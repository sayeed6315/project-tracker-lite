<<<<<<< HEAD
import "./globals.css";
import { WorkspaceProvider } from "@/context/WorkspaceContext";

export const metadata = {
  title: "Project Tracker Lite",
  description: "Plan projects, organise tasks and track progress.",
=======
import './globals.css';
import { WorkspaceProvider } from '@/context/WorkspaceContext';

export const metadata = {
  title: 'Project Tracker Lite',
  description: 'Plan projects, organise tasks and track progress.',
>>>>>>> 0dca377 (Changes done)
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <WorkspaceProvider>{children}</WorkspaceProvider>
      </body>
    </html>
  );
}
