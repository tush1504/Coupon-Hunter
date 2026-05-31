import { redirect } from 'next/navigation';
import { requireAuth } from '@/lib/auth/session';
import { DashboardClient } from './DashboardClient';

export default async function DashboardPage() {
  try {
    await requireAuth();
  } catch {
    redirect('/');
  }
  return <DashboardClient />;
}
