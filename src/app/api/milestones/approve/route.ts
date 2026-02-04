import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { milestoneId, userId } = await req.json();
  const supabase = createAdminClient();

  // 1. Verify user is authorized (Client or Admin)
  const { data: profile } = await supabase.from('profiles').eq('id', userId).single();
  if (!profile || (profile.role !== 'client' && profile.role !== 'admin')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  // 2. Get milestone and project info
  const { data: milestone, error: mError } = await supabase
    .from('milestones')
    .select('*, projects(*)')
    .eq('id', milestoneId)
    .single();

  if (mError || !milestone) {
    return NextResponse.json({ error: 'Milestone not found' }, { status: 404 });
  }

  if (milestone.status === 'approved') {
    return NextResponse.json({ error: 'Already approved' }, { status: 400 });
  }

  const project = milestone.projects;
  const releaseAmount = Number(milestone.amount);

  // 3. Update milestone and project (Using RPC for atomicity if available)
  const { error: rpcError } = await supabase.rpc('approve_milestone_v1', {
    p_milestone_id: milestoneId,
    p_project_id: project.id,
    p_amount: releaseAmount,
    p_user_id: userId,
    p_reason: `Milestone Release: ${milestone.title}`
  });

  if (rpcError) {
    console.warn('RPC approve_milestone_v1 failed or not found, falling back to sequential updates');

    const newEscrowBalance = Number(project.escrow_balance) - releaseAmount;

    // Sequential fallback
    const { error: updateError } = await supabase
      .from('milestones')
      .update({ status: 'approved' })
      .eq('id', milestoneId);

    if (updateError) return NextResponse.json({ error: 'Update failed' }, { status: 500 });

    await supabase
      .from('projects')
      .update({ escrow_balance: newEscrowBalance })
      .eq('id', project.id);

    await supabase.from('escrow_transactions').insert({
      project_id: project.id,
      type: 'release',
      amount: releaseAmount,
      running_balance: newEscrowBalance,
      created_by: userId,
      reason: `Milestone Release: ${milestone.title}`,
    });
  }

  // 5. Calculate Commissions (Example: 25% to commissioner)
  // Get commissioner for this project
  const { data: participants } = await supabase
    .from('project_participants')
    .select('*')
    .eq('project_id', project.id)
    .eq('role', 'commissioner');

  if (participants && participants.length > 0) {
    const commissionerId = participants[0].user_id;
    const commissionAmount = releaseAmount * 0.25;

    await supabase.from('commission_entries').insert({
      project_id: project.id,
      user_id: commissionerId,
      amount: commissionAmount,
      percentage: 25,
      status: 'available'
    });
  }

  // 6. Notify Participants
  try {
    await resend.emails.send({
      from: 'creatives.ke <onboarding@resend.dev>',
      to: [project.metadata?.dev_email || 'dev@example.com'],
      subject: `Milestone Approved: ${milestone.title}`,
      html: `
        <h1>Congratulations!</h1>
        <p>Your milestone <strong>${milestone.title}</strong> has been approved by the client.</p>
        <p>Funds of <strong>KES ${releaseAmount.toLocaleString()}</strong> have been released from escrow.</p>
        <p><a href="${process.env.NEXTAUTH_URL}/dashboard/projects/${project.id}">View Project Status</a></p>
      `,
    });
  } catch (err) {
    console.error('Email notify failed', err);
  }

  return NextResponse.json({ success: true });
}
