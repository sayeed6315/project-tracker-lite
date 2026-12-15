<<<<<<< HEAD
import Dashboard from "@/components/Dashboard";
export default function DashboardPage() {
=======
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import Dashboard from '@/components/Dashboard';

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

>>>>>>> 0dca377 (Changes done)
  return <Dashboard />;
}
