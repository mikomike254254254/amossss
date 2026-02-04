'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GitBranch, CheckCircle2, Clock, Terminal, Github } from 'lucide-react';

export default function DeveloperDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="card-bento md:col-span-2">
          <CardHeader>
            <CardTitle>Assigned Projects</CardTitle>
            <CardDescription>You are working on 2 active projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[1, 2].map((i) => (
                <div key={i} className="p-6 rounded-2xl border border-border/50 bg-secondary/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4">
                    <Github className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold">Project KEA-00{i}</h3>
                        <Badge variant="outline">Sprint {i+1}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Managed Services Backend API</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button variant="outline" size="sm">
                        <Terminal className="mr-2 h-4 w-4" /> Staging URL
                      </Button>
                      <Button className="btn-primary" size="sm">
                        Submit Milestone
                      </Button>
                    </div>
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Next Milestone: <span className="text-foreground">Authentication Module</span></span>
                      <span>Due in 4 days</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[45%]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="card-bento">
            <CardHeader>
              <CardTitle>Milestone Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-sm flex-1">Database Schema</span>
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  <span className="text-sm flex-1">Auth Implementation</span>
                  <Clock className="h-4 w-4 text-orange-500" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  <span className="text-sm flex-1 text-muted-foreground">API Docs</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-bento">
            <CardHeader>
              <CardTitle>Git Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { commit: 'fix: auth middleware', time: '1h ago' },
                  { commit: 'feat: add user profile', time: '3h ago' },
                ].map((log, i) => (
                  <div key={i} className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <GitBranch className="h-3 w-3 text-muted-foreground" />
                      <span className="font-mono text-muted-foreground">{log.commit}</span>
                    </div>
                    <span className="text-muted-foreground/60">{log.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
