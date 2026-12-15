<<<<<<< HEAD
import ProjectDetail from "@/components/ProjectDetail";
export default async function Page({ params }) {
  const { id } = await params;
=======
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import ProjectDetail from '@/components/ProjectDetail';

export default async function Page({ params }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  const { id } = await params;

>>>>>>> 0dca377 (Changes done)
  return <ProjectDetail projectId={id} />;
}
