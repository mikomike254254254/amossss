'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Clock, ChevronRight, FileText } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function ProjectMilestones({ milestones }: { milestones: any[] }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Project Milestones</h3>
        <Badge variant="outline">{milestones.length} Total</Badge>
      </div>

      <Accordion type="single" collapsible className="space-y-4">
        {milestones.map((m, i) => (
          <AccordionItem key={m.id} value={m.id} className="border rounded-xl bg-card px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-4 text-left w-full">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  m.status === 'approved' ? 'bg-green-500 text-white' :
                  m.status === 'submitted' ? 'bg-orange-500 text-white' : 'bg-secondary text-muted-foreground'
                }`}>
                  {m.status === 'approved' ? <CheckCircle2 className="h-5 w-5" /> : <span className="text-xs font-bold">{i+1}</span>}
                </div>
                <div className="flex-1">
                  <p className="font-bold">{m.title}</p>
                  <p className="text-xs text-muted-foreground">KES {m.amount.toLocaleString()}</p>
                </div>
                <Badge variant={m.status === 'approved' ? 'default' : m.status === 'submitted' ? 'secondary' : 'outline'} className="mr-4 capitalize">
                  {m.status}
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-6 space-y-6 border-t">
              <div className="space-y-2">
                <p className="text-sm font-medium">Description</p>
                <p className="text-sm text-muted-foreground">{m.description}</p>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium">Acceptance Criteria</p>
                <ul className="space-y-2">
                  {m.acceptance_criteria?.map((criteria: string, ci: number) => (
                    <li key={ci} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <div className="w-5 h-5 rounded border flex items-center justify-center mt-0.5 shrink-0">
                         {m.status === 'approved' && <CheckCircle2 className="h-3 w-3 text-green-500" />}
                      </div>
                      {criteria}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                {m.status === 'pending' && (
                  <Button size="sm" className="btn-primary">Submit for Review</Button>
                )}
                {m.status === 'submitted' && (
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">Approve & Release Funds</Button>
                    <Button size="sm" variant="outline" className="text-destructive">Reject</Button>
                  </div>
                )}
                <Button size="sm" variant="ghost">
                  <FileText className="mr-2 h-4 w-4" /> View Submissions
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
