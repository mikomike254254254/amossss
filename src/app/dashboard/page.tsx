'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import DashboardLayout from '@/components/layout/DashboardLayout';
import AdminDashboard from '@/components/dashboard/admin/AdminDashboard';
import ClientDashboard from '@/components/dashboard/client/ClientDashboard';
import SalesDashboard from '@/components/dashboard/sales/SalesDashboard';
import DeveloperDashboard from '@/components/dashboard/developer/DeveloperDashboard';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const getRole = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      if (profile) {
        setRole(profile.role);
      }
      setLoading(false);
    };

    getRole();
  }, [supabase]);

  const renderDashboard = () => {
    switch (role) {
      case 'admin':
        return <AdminDashboard />;
      case 'client':
        return <ClientDashboard />;
      case 'commissioner':
        return <SalesDashboard />;
      case 'developer':
        return <DeveloperDashboard />;
      default:
        return <div className="p-8 text-center">Unauthorized or Role not found.</div>;
    }
  };

  return (
    <DashboardLayout>
      {loading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-64 rounded-xl" />
        </div>
      ) : (
        renderDashboard()
      )}
    </DashboardLayout>
  );
}
