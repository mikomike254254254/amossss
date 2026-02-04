'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProjectParticipants({ participants }: { participants: any[] }) {
  return (
    <Card className="card-bento">
      <CardHeader>
        <CardTitle className="text-sm font-bold">Team Members</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {participants.map((p) => (
          <div key={p.id} className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="h-10 w-10 border border-border">
                <AvatarImage src={p.profiles?.avatar_url} />
                <AvatarFallback>{p.profiles?.display_name?.[0]}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{p.profiles?.display_name}</p>
              <Badge variant="secondary" className="text-[10px] capitalize h-4 px-1.5">{p.role}</Badge>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
