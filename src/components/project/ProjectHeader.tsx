'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Share2, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectHeader({ project }: { project: any }) {
  const progress = 65; // Example progress

  return (
    <div className="bg-background border-b sticky top-0 z-30">
      <div className="px-4 md:px-8 py-4 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-display font-bold">{project.title}</h2>
              <Badge variant="outline" className="font-mono text-[10px]">{project.code}</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <Badge className="bg-green-500 hover:bg-green-600">Deposit Paid</Badge>
              <span className="text-muted-foreground">•</span>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="font-medium text-foreground">KES {project.escrow_balance?.toLocaleString()}</span> in Escrow
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Share2 className="mr-2 h-4 w-4" /> Share Link
            </Button>
            <Button className="btn-primary" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" /> View Staging
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-muted-foreground">Project Completion</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full header-gradient"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
