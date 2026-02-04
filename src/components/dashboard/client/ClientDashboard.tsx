'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Briefcase, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ClientDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-6">
        <Card className="flex-1 card-bento border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-xl">What you need to do</CardTitle>
            <CardDescription>You have 2 pending actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border shadow-sm">
              <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                <Clock className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Approve Milestone 2: UI Design</p>
                <p className="text-xs text-muted-foreground">Submitted 4 hours ago by Dev Team</p>
              </div>
              <Button size="sm" className="btn-primary">Review</Button>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border shadow-sm">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Reply to Commissioner</p>
                <p className="text-xs text-muted-foreground">New message in project KEA-001</p>
              </div>
              <Button size="sm" variant="outline">Reply</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="md:w-1/3 card-bento">
          <CardHeader>
            <CardTitle>Escrow Wallet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold">KES 43,000</div>
            <p className="text-sm text-muted-foreground">Total funds currently held in secure escrow for your projects.</p>
            <Button variant="outline" className="w-full">View Transactions</Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-display font-bold">Active Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <Card key={i} className="card-bento overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="h-2 bg-primary/10">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: i === 1 ? '65%' : '20%' }}
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Project KEA-00{i}</CardTitle>
                    <CardDescription>Mobile E-commerce App</CardDescription>
                  </div>
                  <Badge variant={i === 1 ? 'default' : 'secondary'}>{i === 1 ? 'In Progress' : 'Setting Up'}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm mb-4">
                  <span className="text-muted-foreground">Overall Progress</span>
                  <span className="font-bold">{i === 1 ? '65%' : '20%'}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> Due in 12 days
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="h-3 w-3" /> 4/6 Milestones
                  </div>
                </div>
                <Button className="w-full group-hover:btn-primary transition-all" variant="outline" asChild>
                  <Link href={`/dashboard/projects/KEA-00${i}`}>
                    Go to Project Page <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
