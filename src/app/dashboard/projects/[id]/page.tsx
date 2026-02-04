'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ProjectHeader from '@/components/project/ProjectHeader';
import ProjectMilestones from '@/components/project/ProjectMilestones';
import ProjectChat from '@/components/project/ProjectChat';
import ProjectParticipants from '@/components/project/ProjectParticipants';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { History, FileText, CreditCard, LayoutDashboard } from 'lucide-react';

export default function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState<any>(null);
  const [milestones, setMilestones] = useState<any[]>([]);
  const [participants, setParticipants] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      // Fetch project
      const { data: proj } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single();

      // If not found by ID, try code (id might be KEA-001)
      if (!proj) {
         const { data: projByCode } = await supabase
          .from('projects')
          .select('*')
          .eq('code', id)
          .single();
         setProject(projByCode);
      } else {
        setProject(proj);
      }

      // Fetch milestones
      const { data: mil } = await supabase
        .from('milestones')
        .select('*')
        .eq('project_id', proj?.id || id)
        .order('position', { ascending: true });
      setMilestones(mil || []);

      // Fetch participants
      const { data: part } = await supabase
        .from('project_participants')
        .select('*, profiles(display_name, avatar_url, role)')
        .eq('project_id', proj?.id || id);
      setParticipants(part || []);

      setLoading(false);
    };

    fetchData();
  }, [id, supabase]);

  if (loading) return (
    <DashboardLayout>
      <div className="space-y-6">
        <Skeleton className="h-40 w-full" />
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
           <Skeleton className="lg:col-span-3 h-96" />
           <Skeleton className="h-96" />
        </div>
      </div>
    </DashboardLayout>
  );

  // Fallback data for demo if not in DB
  const displayProject = project || {
    title: 'Kenya E-commerce Platform',
    code: 'KEA-001',
    escrow_balance: 43000,
  };

  const displayMilestones = milestones.length > 0 ? milestones : [
    { id: '1', title: 'Requirement Gathering', amount: 10000, status: 'approved', position: 1, acceptance_criteria: ['Signed BRD', 'User Stories'], description: 'Initial phase to define project scope.' },
    { id: '2', title: 'UI/UX Design', amount: 15000, status: 'submitted', position: 2, acceptance_criteria: ['Figma link', 'Mobile/Desktop views'], description: 'High fidelity designs for the platform.' },
    { id: '3', title: 'Backend Development', amount: 20000, status: 'pending', position: 3, acceptance_criteria: ['API documentation', 'Auth module'], description: 'Setting up servers and database.' },
  ];

  const displayParticipants = participants.length > 0 ? participants : [
    { id: 'p1', role: 'client', profiles: { display_name: 'John Client', role: 'client' } },
    { id: 'p2', role: 'commissioner', profiles: { display_name: 'Sarah Sales', role: 'commissioner' } },
    { id: 'p3', role: 'developer', profiles: { display_name: 'David Dev', role: 'developer' } },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardLayout>
        <div className="max-w-7xl mx-auto space-y-6">
          <ProjectHeader project={displayProject} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-6">
              <Tabs defaultValue="milestones" className="w-full">
                <TabsList className="w-full justify-start bg-background border-b rounded-none h-12 p-0 gap-6">
                  <TabsTrigger value="overview" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full bg-transparent px-0">Overview</TabsTrigger>
                  <TabsTrigger value="milestones" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full bg-transparent px-0">Milestones</TabsTrigger>
                  <TabsTrigger value="communication" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full bg-transparent px-0">Communication</TabsTrigger>
                  <TabsTrigger value="files" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full bg-transparent px-0">Files</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="pt-6">
                  <Card className="card-bento">
                    <CardHeader>
                      <CardTitle>Project Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                       <p>This project aims to deliver a full-featured e-commerce platform localized for the Kenyan market, including integration with local payment gateways and optimized for mobile users.</p>
                       <h4 className="text-foreground font-bold mt-4">Key Goals:</h4>
                       <ul>
                         <li>Responsive Web & Mobile App</li>
                         <li>M-Pesa / Paystack Integration</li>
                         <li>Vendor Dashboard</li>
                         <li>Admin Inventory Management</li>
                       </ul>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="milestones" className="pt-6">
                  <ProjectMilestones milestones={displayMilestones} />
                </TabsContent>

                <TabsContent value="communication" className="pt-6">
                  <ProjectChat projectId={project?.id || 'demo'} userId={user?.id || 'demo'} />
                </TabsContent>

                <TabsContent value="files" className="pt-6">
                  <Card className="card-bento">
                    <CardHeader>
                      <CardTitle>Project Files</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <div className="space-y-4">
                         {[1, 2].map(i => (
                           <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-border/50">
                             <div className="flex items-center gap-3">
                               <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                                 <FileText className="h-5 w-5" />
                               </div>
                               <div>
                                 <p className="text-sm font-bold">Requirement_Doc_v{i}.pdf</p>
                                 <p className="text-xs text-muted-foreground">2.4 MB • Uploaded 3 days ago</p>
                               </div>
                             </div>
                             <Button size="sm" variant="ghost">Download</Button>
                           </div>
                         ))}
                       </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <Card className="card-bento border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <LayoutDashboard className="h-4 w-4" /> Next Steps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium mb-4">Review the UI Design milestone submitted by David Dev.</p>
                  <Button className="w-full btn-primary" size="sm">Go to Milestone</Button>
                </CardContent>
              </Card>

              <ProjectParticipants participants={displayParticipants} />

              <Card className="card-bento">
                <CardHeader>
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <History className="h-4 w-4" /> Activity Feed
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <div>
                          <p className="text-xs font-medium">David Dev submitted Milestone 2</p>
                          <p className="text-[10px] text-muted-foreground">Today at 2:34 PM</p>
                        </div>
                     </div>
                   ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </div>
  );
}
