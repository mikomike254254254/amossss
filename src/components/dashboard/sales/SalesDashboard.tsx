'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, TrendingUp, DollarSign, Plus, ArrowRight, UserPlus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function SalesDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="card-bento">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Lifetime Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">KES 842,500</div>
          </CardContent>
        </Card>
        <Card className="card-bento">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Commission</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KES 124,000</div>
          </CardContent>
        </Card>
        <Card className="card-bento">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
          </CardContent>
        </Card>
        <Card className="card-bento">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Conversion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">32%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 card-bento">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Leads</CardTitle>
              <CardDescription>Manage your latest sales opportunities</CardDescription>
            </div>
            <Button size="sm" className="btn-primary">
              <Plus className="mr-2 h-4 w-4" /> New Lead
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Sarah Omari', project: 'SaaS Platform', budget: 'KES 500k+', status: 'Proposal Sent' },
                { name: 'David Kimani', project: 'Mobile App', budget: 'KES 250k', status: 'Contacted' },
                { name: 'Alice Wambui', project: 'Corporate Site', budget: 'KES 150k', status: 'Qualified' },
              ].map((lead, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-sm">
                      {lead.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">{lead.project} • {lead.budget}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="secondary" className="hidden sm:inline-flex">{lead.status}</Badge>
                    <Button size="icon" variant="ghost">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="card-bento bg-primary text-white">
            <CardHeader>
              <CardTitle>Referral Program</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-white/80">
                Invite other commissioners and earn a 5% override on all their sales.
              </p>
              <Button variant="secondary" className="w-full text-primary font-bold">
                <UserPlus className="mr-2 h-4 w-4" /> Invite Partner
              </Button>
            </CardContent>
          </Card>

          <Card className="card-bento">
            <CardHeader>
              <CardTitle>Payout Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Available for payout</span>
                <span className="font-bold">KES 45,000</span>
              </div>
              <Button variant="outline" className="w-full">Request Payout</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
