import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

const getModel = () => process.env.OPENAI_MODEL || "gpt-4.1-mini";

function getProviderError(status) {
  if (status === 401) {
    return {
      code: "AI_AUTH_FAILED",
      message: "Your OpenAI API key is invalid. Check your .env.local file.",
    };
  }

  if (status === 403 || status === 404) {
    return {
      code: "AI_MODEL_UNAVAILABLE",
      message:
        "The configured AI model is unavailable for this API key. Check OPENAI_MODEL.",
    };
  }

  if (status === 429) {
    return {
      code: "AI_RATE_LIMITED",
      message: "The OpenAI API rate limit or usage limit has been reached.",
    };
  }

  return {
    code: "AI_PROVIDER_ERROR",
    message:
      "The AI provider could not complete the request. Please try again.",
  };
}

// Check whether the configured API key and model can be accessed.
export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { connected: false, message: "Please log in." },
        { status: 401 },
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        connected: false,
        code: "AI_NOT_CONFIGURED",
        message: "Add OPENAI_API_KEY to your .env.local file.",
      });
    }

    const model = getModel();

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
      code: "AI_UNAVAILABLE",
      message:
        "Unable to connect to the OpenAI service. Check your internet connection.",
    });
  }
}

// Send a project-related message to OpenAI.
export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ message: "Please log in." }, { status: 401 });
    }

    const { message, project } = await request.json();

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 2000
    ) {
      return NextResponse.json(
        { message: "Enter a message up to 2,000 characters." },
        { status: 400 },
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          code: "AI_NOT_CONFIGURED",
          message: "AI is not configured. Add OPENAI_API_KEY to .env.local.",
        },
        { status: 503 },
      );
    }

    const projectContext =
      project && typeof project === "object"
        ? JSON.stringify({
            name: String(project.name || "").slice(0, 120),
            description: String(project.description || "").slice(0, 1500),
            priority: project.priority,
            dueDate: project.dueDate,
            tasks: Array.isArray(project.tasks)
              ? project.tasks.slice(0, 100).map((task) => ({
                  title: String(task.title || "").slice(0, 160),
                  status: task.status,
                  dueDate: task.dueDate,
                }))
              : [],
          })
        : "{}";

    let response;

    try {
      response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: getModel(),
          instructions:
            "You are a concise project management assistant. Use the supplied project context to answer. Be practical, do not invent project facts, and clearly say when information is missing.",
          input: `Project context: ${projectContext}\n\nUser question: ${message.trim()}`,
        }),
      });
    } catch {
      return NextResponse.json(
        {
          code: "AI_UNAVAILABLE",
          message:
            "Unable to reach OpenAI. Check your internet connection and try again.",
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
      .filter((item) => item.type === "output_text")
      .map((item) => item.text)
      .join("\n")
      .trim();

    if (!reply) {
      return NextResponse.json(
        {
          code: "AI_EMPTY_RESPONSE",
          message: "The AI returned an empty response. Please try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { message: "Unable to process your AI request." },
      { status: 500 },
    );
  }
}
