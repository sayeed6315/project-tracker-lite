<<<<<<< HEAD
import ProjectsPage from "@/components/ProjectsPage";
export default function Page() {
=======
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import ProjectsPage from '@/components/ProjectsPage';

export default async function Page() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

>>>>>>> 0dca377 (Changes done)
  return <ProjectsPage />;
}
