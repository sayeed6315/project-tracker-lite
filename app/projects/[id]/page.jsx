import ProjectDetail from "@/components/ProjectDetail";
export default async function Page({ params }) {
  const { id } = await params;
  return <ProjectDetail projectId={id} />;
}
