<<<<<<< HEAD
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

const getModel = () => process.env.OPENAI_MODEL || "gpt-4.1-mini";
=======
import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';

const getModel = () => process.env.OPENAI_MODEL || 'gpt-4.1-mini';
>>>>>>> 0dca377 (Changes done)

function getProviderError(status) {
  if (status === 401) {
    return {
<<<<<<< HEAD
      code: "AI_AUTH_FAILED",
      message: "Your OpenAI API key is invalid. Check your .env.local file.",
=======
      code: 'AI_AUTH_FAILED',
      message: 'Your OpenAI API key is invalid. Check your .env.local file.',
>>>>>>> 0dca377 (Changes done)
    };
  }

  if (status === 403 || status === 404) {
    return {
<<<<<<< HEAD
      code: "AI_MODEL_UNAVAILABLE",
      message:
        "The configured AI model is unavailable for this API key. Check OPENAI_MODEL.",
=======
      code: 'AI_MODEL_UNAVAILABLE',
      message: 'The configured AI model is unavailable for this API key. Check OPENAI_MODEL.',
>>>>>>> 0dca377 (Changes done)
    };
  }

  if (status === 429) {
    return {
<<<<<<< HEAD
      code: "AI_RATE_LIMITED",
      message: "The OpenAI API rate limit or usage limit has been reached.",
=======
      code: 'AI_RATE_LIMITED',
      message: 'The OpenAI API rate limit or usage limit has been reached.',
>>>>>>> 0dca377 (Changes done)
    };
  }

  return {
<<<<<<< HEAD
    code: "AI_PROVIDER_ERROR",
    message:
      "The AI provider could not complete the request. Please try again.",
  };
}

// Check whether the configured API key and model can be accessed.
=======
    code: 'AI_PROVIDER_ERROR',
    message: 'The AI provider could not complete the request. Please try again.',
  };
}
>>>>>>> 0dca377 (Changes done)
export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
<<<<<<< HEAD
      return NextResponse.json(
        { connected: false, message: "Please log in." },
        { status: 401 },
      );
=======
      return NextResponse.json({ connected: false, message: 'Please log in.' }, { status: 401 });
>>>>>>> 0dca377 (Changes done)
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        connected: false,
<<<<<<< HEAD
        code: "AI_NOT_CONFIGURED",
        message: "Add OPENAI_API_KEY to your .env.local file.",
=======
        code: 'AI_NOT_CONFIGURED',
        message:
          'The AI assistant is temporarily unavailable. You can still use the task generator.',
>>>>>>> 0dca377 (Changes done)
      });
    }

    const model = getModel();

<<<<<<< HEAD
    const response = await fetch(
      `https://api.openai.com/v1/models/${encodeURIComponent(model)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
        cache: "no-store",
      },
    );
=======
    const response = await fetch(`https://api.openai.com/v1/models/${encodeURIComponent(model)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
      cache: 'no-store',
    });
>>>>>>> 0dca377 (Changes done)

    if (!response.ok) {
      const error = getProviderError(response.status);

      return NextResponse.json({
        connected: false,
        ...error,
      });
    }

    return NextResponse.json({
      connected: true,
      model,
    });
  } catch {
    return NextResponse.json({
      connected: false,
<<<<<<< HEAD
      code: "AI_UNAVAILABLE",
      message:
        "Unable to connect to the OpenAI service. Check your internet connection.",
    });
  }
}

// Send a project-related message to OpenAI.
=======
      code: 'AI_UNAVAILABLE',
      message: 'Unable to connect to the OpenAI service. Check your internet connection.',
    });
  }
}
>>>>>>> 0dca377 (Changes done)
export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
<<<<<<< HEAD
      return NextResponse.json({ message: "Please log in." }, { status: 401 });
=======
      return NextResponse.json({ message: 'Please log in.' }, { status: 401 });
>>>>>>> 0dca377 (Changes done)
    }

    const { message, project } = await request.json();

<<<<<<< HEAD
    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 2000
    ) {
      return NextResponse.json(
        { message: "Enter a message up to 2,000 characters." },
=======
    if (typeof message !== 'string' || !message.trim() || message.length > 2000) {
      return NextResponse.json(
        { message: 'Enter a message up to 2,000 characters.' },
>>>>>>> 0dca377 (Changes done)
        { status: 400 },
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
<<<<<<< HEAD
          code: "AI_NOT_CONFIGURED",
          message: "AI is not configured. Add OPENAI_API_KEY to .env.local.",
=======
          code: 'AI_NOT_CONFIGURED',
          message: 'The AI assistant is temporarily unavailable. Please try again later.',
>>>>>>> 0dca377 (Changes done)
        },
        { status: 503 },
      );
    }

    const projectContext =
<<<<<<< HEAD
      project && typeof project === "object"
        ? JSON.stringify({
            name: String(project.name || "").slice(0, 120),
            description: String(project.description || "").slice(0, 1500),
=======
      project && typeof project === 'object'
        ? JSON.stringify({
            name: String(project.name || '').slice(0, 120),
            description: String(project.description || '').slice(0, 1500),
>>>>>>> 0dca377 (Changes done)
            priority: project.priority,
            dueDate: project.dueDate,
            tasks: Array.isArray(project.tasks)
              ? project.tasks.slice(0, 100).map((task) => ({
<<<<<<< HEAD
                  title: String(task.title || "").slice(0, 160),
=======
                  title: String(task.title || '').slice(0, 160),
>>>>>>> 0dca377 (Changes done)
                  status: task.status,
                  dueDate: task.dueDate,
                }))
              : [],
          })
<<<<<<< HEAD
        : "{}";
=======
        : '{}';
>>>>>>> 0dca377 (Changes done)

    let response;

    try {
<<<<<<< HEAD
      response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
=======
      response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
>>>>>>> 0dca377 (Changes done)
        },
        body: JSON.stringify({
          model: getModel(),
          instructions:
<<<<<<< HEAD
            "You are a concise project management assistant. Use the supplied project context to answer. Be practical, do not invent project facts, and clearly say when information is missing.",
=======
            'You are a concise project management assistant. Use the supplied project context to answer. Be practical, do not invent project facts, and clearly say when information is missing.',
>>>>>>> 0dca377 (Changes done)
          input: `Project context: ${projectContext}\n\nUser question: ${message.trim()}`,
        }),
      });
    } catch {
      return NextResponse.json(
        {
<<<<<<< HEAD
          code: "AI_UNAVAILABLE",
          message:
            "Unable to reach OpenAI. Check your internet connection and try again.",
=======
          code: 'AI_UNAVAILABLE',
          message: 'Unable to reach OpenAI. Check your internet connection and try again.',
>>>>>>> 0dca377 (Changes done)
        },
        { status: 503 },
      );
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = getProviderError(response.status);

      return NextResponse.json(
        {
          ...error,
          message: data.error?.message || error.message,
        },
        { status: response.status === 429 ? 429 : 502 },
      );
    }

    const reply = data.output
      ?.flatMap((item) => item.content || [])
<<<<<<< HEAD
      .filter((item) => item.type === "output_text")
      .map((item) => item.text)
      .join("\n")
=======
      .filter((item) => item.type === 'output_text')
      .map((item) => item.text)
      .join('\n')
>>>>>>> 0dca377 (Changes done)
      .trim();

    if (!reply) {
      return NextResponse.json(
        {
<<<<<<< HEAD
          code: "AI_EMPTY_RESPONSE",
          message: "The AI returned an empty response. Please try again.",
=======
          code: 'AI_EMPTY_RESPONSE',
          message: 'The AI returned an empty response. Please try again.',
>>>>>>> 0dca377 (Changes done)
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch {
<<<<<<< HEAD
    return NextResponse.json(
      { message: "Unable to process your AI request." },
      { status: 500 },
    );
=======
    return NextResponse.json({ message: 'Unable to process your AI request.' }, { status: 500 });
>>>>>>> 0dca377 (Changes done)
  }
}
