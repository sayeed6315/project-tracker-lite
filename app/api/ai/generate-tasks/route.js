import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';

const fallbackTasks = (projectName, description) => {
  const subject = String(projectName || 'the project')
    .trim()
    .slice(0, 100);
  const detail = String(description || '').trim();
  const taskTitles = [
    `Review requirements and define the scope for ${subject}`,
    `Break ${subject} into milestones and deliverables`,
    `Create the initial structure and project setup`,
    `Implement the main features described in the project brief`,
    `Test the key workflows and fix issues`,
    `Review the completed work and prepare the release`,
  ];
  if (detail.length > 180) {
    taskTitles.splice(1, 0, 'Identify dependencies, constraints and acceptance criteria');
  }
  return taskTitles.map((title, index) => ({
    title,
    priority:
      index === 0 || index === 1 ? 'High' : index === taskTitles.length - 1 ? 'Low' : 'Medium',
  }));
};

function parseTasks(text) {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '');
  const parsed = JSON.parse(cleaned);
  const tasks = Array.isArray(parsed) ? parsed : parsed.tasks;
  if (!Array.isArray(tasks)) return [];
  return tasks
    .filter((task) => task && typeof task.title === 'string' && task.title.trim())
    .slice(0, 12)
    .map((task) => ({
      title: task.title.trim().slice(0, 200),
      priority: ['Low', 'Medium', 'High'].includes(task.priority) ? task.priority : 'Medium',
    }));
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ message: 'Please log in.' }, { status: 401 });

    const body = await request.json();
    const description =
      typeof body.description === 'string' ? body.description.trim().slice(0, 3000) : '';
    const project = body.project && typeof body.project === 'object' ? body.project : {};
    const projectName = String(project.name || 'Project').slice(0, 120);
    if (!description && !project.description) {
      return NextResponse.json(
        { message: 'Add a short project description first.' },
        { status: 400 },
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        tasks: fallbackTasks(projectName, description || project.description),
        source: 'sample',
      });
    }

    const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini';
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        instructions:
          'Generate 5 to 10 concise, actionable project tasks. Return only valid JSON in the exact shape {"tasks":[{"title":"...","priority":"Low|Medium|High"}]}. Do not include markdown or explanations. Avoid duplicating existing tasks.',
        input: JSON.stringify({
          projectName,
          description: description || project.description || '',
          projectPriority: project.priority || 'Medium',
          existingTasks: Array.isArray(project.tasks) ? project.tasks.slice(0, 80) : [],
        }),
      }),
      cache: 'no-store',
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return NextResponse.json(
        { message: 'Task generation is temporarily unavailable. Please try again.' },
        { status: 502 },
      );
    }
    const output =
      data.output
        ?.flatMap((item) => item.content || [])
        .filter((item) => item.type === 'output_text')
        .map((item) => item.text)
        .join('\n') || '';
    const tasks = parseTasks(output);
    if (!tasks.length)
      return NextResponse.json(
        { message: 'The task generator returned no usable suggestions. Try again.' },
        { status: 502 },
      );
    return NextResponse.json({ tasks, source: 'ai' });
  } catch {
    return NextResponse.json(
      { message: 'Unable to generate tasks right now. Please try again.' },
      { status: 500 },
    );
  }
}
