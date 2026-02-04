import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { Resend } from 'resend';
import crypto from 'crypto';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get('x-paystack-signature');

  if (!signature) {
    return new Response('No signature', { status: 401 });
  }

  // Verify signature
  const hash = crypto
    .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY!)
    .update(body)
    .digest('hex');

  if (hash !== signature) {
    return new Response('Invalid signature', { status: 401 });
  }

  const event = JSON.parse(body);
  const supabase = createAdminClient();

  if (event.event === 'charge.success') {
    const { data: paymentData } = event;
    const { metadata } = paymentData;
    const projectId = metadata.project_id;
    const amount = paymentData.amount / 100; // Paystack sends in kobo/cents

    // 1. Get project info (for email and fallback)
    const { data: project, error: projectError } = await supabase
      .from('projects')
      .select('*')
      .eq('id', projectId)
      .single();

    if (projectError) {
      console.error('Project not found', projectError);
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    // 2. Use RPC for atomic update if available
    const { error: rpcError } = await supabase.rpc('handle_deposit_v1', {
      p_project_id: projectId,
      p_amount: amount,
      p_payment_id: paymentData.id,
      p_reason: 'Initial deposit via Paystack'
    });

    if (rpcError) {
      console.warn('RPC handle_deposit_v1 failed or not found, falling back to sequential updates');

      const newBalance = Number(project.escrow_balance) + amount;

      await supabase
        .from('projects')
        .update({
          status: 'deposit_paid',
          escrow_balance: newBalance
        })
        .eq('id', projectId);

      // 3. Create escrow transaction record
      await supabase.from('escrow_transactions').insert({
        project_id: projectId,
        type: 'deposit',
        amount: amount,
        running_balance: newBalance,
        reason: 'Initial deposit via Paystack',
      });
    }

    // 3. Send confirmation email via Resend
    try {
      await resend.emails.send({
        from: 'creatives.ke <onboarding@resend.dev>',
        to: [project.metadata?.client_email || 'client@example.com'],
        subject: `Deposit Received for Project ${project.code}`,
        html: `
          <h1>Deposit Received!</h1>
          <p>Hi there,</p>
          <p>We've successfully received your deposit of <strong>KES ${amount.toLocaleString()}</strong> for project <strong>${project.title}</strong>.</p>
          <p>Your project status is now updated to <strong>Deposit Paid</strong>. The team will begin work immediately.</p>
          <p><a href="${process.env.NEXTAUTH_URL}/dashboard/projects/${project.id}">View Project Page</a></p>
          <br/>
          <p>Thanks,<br/>creatives.ke Team</p>
        `,
      });
    } catch (emailError) {
      console.error('Email failed to send', emailError);
    }
  }

  return NextResponse.json({ received: true });
}
