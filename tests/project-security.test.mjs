<<<<<<< HEAD
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = async (file) => readFile(path.join(root, file), "utf8");
const validationSource = await source("lib/projectValidation.js");
const validationUrl = `data:text/javascript;base64,${Buffer.from(validationSource).toString("base64")}`;
const { validateProjectInput } = await import(validationUrl);
const validProject = {
  name: "Website refresh",
  description: "A project",
  priority: "Medium",
  dueDate: "2026-12-01",
  icon: "briefcase",
  tasks: [
    {
      id: "task-1",
      title: "Plan",
      status: "To Do",
      priority: "High",
      assignee: "Alex",
      dueDate: "2026-12-02",
=======
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = async (file) => readFile(path.join(root, file), 'utf8');
const validationSource = await source('lib/projectValidation.js');
const validationUrl = `data:text/javascript;base64,${Buffer.from(validationSource).toString('base64')}`;
const { validateProjectInput } = await import(validationUrl);
const validProject = {
  name: 'Website refresh',
  description: 'A project',
  priority: 'Medium',
  dueDate: '2026-12-01',
  icon: 'briefcase',
  tasks: [
    {
      id: 'task-1',
      title: 'Plan',
      status: 'To Do',
      priority: 'High',
      assignee: 'Alex',
      dueDate: '2026-12-02',
>>>>>>> 0dca377 (Changes done)
    },
  ],
};

<<<<<<< HEAD
test("accepts a valid project", () =>
  assert.equal(validateProjectInput(validProject), null));
test("rejects null, arrays and non-object project bodies", () => {
  assert.ok(validateProjectInput(null));
  assert.ok(validateProjectInput([]));
  assert.ok(validateProjectInput("project"));
});
test("requires a non-empty project name", () => {
  assert.ok(validateProjectInput({ ...validProject, name: " " }));
  assert.ok(validateProjectInput({ description: "missing name" }));
});
test("enforces project name length", () =>
  assert.ok(validateProjectInput({ ...validProject, name: "x".repeat(121) })));
test("validates project priority", () =>
  assert.ok(validateProjectInput({ ...validProject, priority: "Urgent" })));
test("validates calendar dates, including leap years", () => {
  assert.equal(
    validateProjectInput({ ...validProject, dueDate: "2024-02-29" }),
    null,
  );
  assert.ok(validateProjectInput({ ...validProject, dueDate: "2025-02-29" }));
  assert.ok(validateProjectInput({ ...validProject, dueDate: "2026-13-01" }));
  assert.ok(validateProjectInput({ ...validProject, dueDate: "tomorrow" }));
});
test("rejects unsupported project fields", () =>
  assert.ok(validateProjectInput({ ...validProject, userId: "attacker-id" })));
test("validates task collection and maximum count", () => {
=======
test('accepts a valid project', () => assert.equal(validateProjectInput(validProject), null));
test('rejects null, arrays and non-object project bodies', () => {
  assert.ok(validateProjectInput(null));
  assert.ok(validateProjectInput([]));
  assert.ok(validateProjectInput('project'));
});
test('requires a non-empty project name', () => {
  assert.ok(validateProjectInput({ ...validProject, name: ' ' }));
  assert.ok(validateProjectInput({ description: 'missing name' }));
});
test('enforces project name length', () =>
  assert.ok(validateProjectInput({ ...validProject, name: 'x'.repeat(121) })));
test('validates project priority', () =>
  assert.ok(validateProjectInput({ ...validProject, priority: 'Urgent' })));
test('validates calendar dates, including leap years', () => {
  assert.equal(validateProjectInput({ ...validProject, dueDate: '2024-02-29' }), null);
  assert.ok(validateProjectInput({ ...validProject, dueDate: '2025-02-29' }));
  assert.ok(validateProjectInput({ ...validProject, dueDate: '2026-13-01' }));
  assert.ok(validateProjectInput({ ...validProject, dueDate: 'tomorrow' }));
});
test('rejects unsupported project fields', () =>
  assert.ok(validateProjectInput({ ...validProject, userId: 'attacker-id' })));
test('validates task collection and maximum count', () => {
>>>>>>> 0dca377 (Changes done)
  assert.ok(validateProjectInput({ ...validProject, tasks: {} }));
  assert.ok(
    validateProjectInput({
      ...validProject,
      tasks: Array.from({ length: 501 }, (_, i) => ({
        id: String(i),
<<<<<<< HEAD
        title: "Task",
=======
        title: 'Task',
>>>>>>> 0dca377 (Changes done)
      })),
    }),
  );
});
<<<<<<< HEAD
test("requires unique task IDs and valid titles", () => {
=======
test('requires unique task IDs and valid titles', () => {
>>>>>>> 0dca377 (Changes done)
  assert.ok(
    validateProjectInput({
      ...validProject,
      tasks: [
<<<<<<< HEAD
        { id: "x", title: "A" },
        { id: "x", title: "B" },
      ],
    }),
  );
  assert.ok(
    validateProjectInput({ ...validProject, tasks: [{ id: "x", title: " " }] }),
  );
  assert.ok(
    validateProjectInput({
      ...validProject,
      tasks: [{ id: "x", title: "x".repeat(201) }],
    }),
  );
});
test("validates task status, priority, assignee and date", () => {
  for (const task of [
    { id: "x", title: "A", status: "Blocked" },
    { id: "x", title: "A", priority: "Urgent" },
    { id: "x", title: "A", assignee: 12 },
    { id: "x", title: "A", dueDate: "not-a-date" },
    { id: "x", title: "A", extra: "not-allowed" },
  ])
    assert.ok(validateProjectInput({ ...validProject, tasks: [task] }));
});
test("supports partial updates but still validates supplied fields", () => {
  assert.equal(
    validateProjectInput({ priority: "High" }, { partial: true }),
    null,
  );
  assert.ok(validateProjectInput({ name: " " }, { partial: true }));
  assert.ok(validateProjectInput({ extra: true }, { partial: true }));
});

test("project API reads are scoped to the authenticated user", async () => {
  const route = await source("app/api/projects/route.js");
  assert.match(route, /Project\.find\(\{\s*userId:\s*user\._id\s*\}\)/);
  assert.match(route, /if\s*\(!user\)/);
});
test("project updates and deletes require both project ID and owner ID", async () => {
  const route = await source("app/api/projects/[id]/route.js");
  assert.match(route, /findOne\(\{\s*_id:\s*id,\s*userId:\s*user\._id\s*\}\)/);
  assert.match(
    route,
    /findOneAndDelete\(\s*\{\s*_id:\s*id,\s*userId:\s*user\._id,?\s*\}\s*\)/,
  );
});
test("passwords are hashed and compared with bcrypt", async () => {
  const register = await source("app/api/auth/register/route.js");
  const login = await source("app/api/auth/login/route.js");
  assert.match(register, /bcrypt\.hash\(password,\s*12\)/);
  assert.match(login, /bcrypt\.compare\(password,\s*user\.password\)/);
});
test("sessions store token hashes and check revocation and expiry", async () => {
  const auth = await source("lib/auth.js");
  assert.match(auth, /createHash\("sha256"\)/);
  assert.match(auth, /revokedAt:\s*null/);
  assert.match(auth, /expiresAt:\s*\{\s*\$gt:\s*new Date\(\)\s*\}/);
});
test("auth cookie is HTTP-only and same-site", async () => {
  const auth = await source("lib/auth.js");
  assert.match(auth, /httpOnly:\s*true/);
  assert.match(auth, /sameSite:\s*"lax"/);
});
test("workspace clears prior projects before reloading the current account", async () => {
  const provider = await source("context/WorkspaceContext.jsx");
  assert.match(provider, /setProjects\(\[\]\)/);
  assert.match(provider, /AUTH_EVENT_KEY/);
  assert.match(provider, /addEventListener\("storage"/);
  assert.match(provider, /requestVersion\.current/);
});
test("dashboard, projects and detail pages use shared workspace state", async () => {
  for (const file of [
    "components/Dashboard.jsx",
    "components/ProjectsPage.jsx",
    "components/ProjectDetail.jsx",
  ]) {
    const code = await source(file);
    assert.match(
      code,
      /useWorkspace\(/,
      `${file} should use shared workspace state`,
    );
=======
        { id: 'x', title: 'A' },
        { id: 'x', title: 'B' },
      ],
    }),
  );
  assert.ok(validateProjectInput({ ...validProject, tasks: [{ id: 'x', title: ' ' }] }));
  assert.ok(
    validateProjectInput({
      ...validProject,
      tasks: [{ id: 'x', title: 'x'.repeat(201) }],
    }),
  );
});
test('validates task status, priority, assignee and date', () => {
  for (const task of [
    { id: 'x', title: 'A', status: 'Blocked' },
    { id: 'x', title: 'A', priority: 'Urgent' },
    { id: 'x', title: 'A', assignee: 12 },
    { id: 'x', title: 'A', dueDate: 'not-a-date' },
    { id: 'x', title: 'A', extra: 'not-allowed' },
  ])
    assert.ok(validateProjectInput({ ...validProject, tasks: [task] }));
});
test('supports partial updates but still validates supplied fields', () => {
  assert.equal(validateProjectInput({ priority: 'High' }, { partial: true }), null);
  assert.ok(validateProjectInput({ name: ' ' }, { partial: true }));
  assert.ok(validateProjectInput({ extra: true }, { partial: true }));
});

test('project API reads are scoped to the authenticated user', async () => {
  const route = await source('app/api/projects/route.js');
  assert.match(route, /Project\.find\(\{\s*userId:\s*user\._id\s*\}\)/);
  assert.match(route, /if\s*\(!user\)/);
});
test('project updates and deletes require both project ID and owner ID', async () => {
  const route = await source('app/api/projects/[id]/route.js');
  assert.match(route, /findOne\(\{\s*_id:\s*id,\s*userId:\s*user\._id\s*\}\)/);
  assert.match(route, /findOneAndDelete\(\s*\{\s*_id:\s*id,\s*userId:\s*user\._id,?\s*\}\s*\)/);
});
test('passwords are hashed and compared with bcrypt', async () => {
  const register = await source('app/api/auth/register/route.js');
  const login = await source('app/api/auth/login/route.js');
  assert.match(register, /bcrypt\.hash\(password,\s*12\)/);
  assert.match(login, /bcrypt\.compare\(password,\s*user\.password\)/);
});
test('sessions store token hashes and check revocation and expiry', async () => {
  const auth = await source('lib/auth.js');
  assert.match(auth, /createHash\(['"]sha256['"]\)/);
  assert.match(auth, /revokedAt:\s*null/);
  assert.match(auth, /expiresAt:\s*\{\s*\$gt:\s*new Date\(\)\s*\}/);
});
test('auth cookie is HTTP-only and same-site', async () => {
  const auth = await source('lib/auth.js');
  assert.match(auth, /httpOnly:\s*true/);
  assert.match(auth, /sameSite:\s*['"]lax['"]/);
});
test('workspace clears prior projects before reloading the current account', async () => {
  const provider = await source('context/WorkspaceContext.jsx');
  assert.match(provider, /setProjects\(\[\]\)/);
  assert.match(provider, /AUTH_EVENT_KEY/);
  assert.match(provider, /addEventListener\(['"]storage['"]/);
  assert.match(provider, /requestVersion\.current/);
});
test('dashboard, projects and detail pages use shared workspace state', async () => {
  for (const file of [
    'components/Dashboard.jsx',
    'components/ProjectsPage.jsx',
    'components/ProjectDetail.jsx',
  ]) {
    const code = await source(file);
    assert.match(code, /useWorkspace\(/, `${file} should use shared workspace state`);
>>>>>>> 0dca377 (Changes done)
    assert.doesNotMatch(
      code,
      /fetchProjects\(\)/,
      `${file} should not independently load a stale project list`,
    );
  }
});
<<<<<<< HEAD
test("collapsed desktop sidebar explicitly displays labels under icons", async () => {
  const css = await source("app/globals.css");
=======
test('collapsed desktop sidebar explicitly displays labels under icons', async () => {
  const css = await source('app/globals.css');
>>>>>>> 0dca377 (Changes done)
  assert.match(
    css,
    /\.app-shell\.sidebar-collapsed \.sidebar \.nav-link \.nav-label\s*\{\s*display:\s*block\s*!important/s,
  );
  assert.match(css, /flex-direction:\s*column/);
});
<<<<<<< HEAD
test("all expected page and authentication API routes exist", async () => {
  for (const file of [
    "app/login/page.jsx",
    "app/signup/page.jsx",
    "app/dashboard/page.jsx",
    "app/projects/page.jsx",
    "app/settings/page.jsx",
    "app/api/auth/login/route.js",
    "app/api/auth/register/route.js",
    "app/api/auth/logout/route.js",
    "app/api/auth/me/route.js",
=======
test('all expected page and authentication API routes exist', async () => {
  for (const file of [
    'app/login/page.jsx',
    'app/signup/page.jsx',
    'app/dashboard/page.jsx',
    'app/projects/page.jsx',
    'app/settings/page.jsx',
    'app/api/auth/login/route.js',
    'app/api/auth/register/route.js',
    'app/api/auth/logout/route.js',
    'app/api/auth/me/route.js',
>>>>>>> 0dca377 (Changes done)
  ]) {
    await source(file);
  }
});

<<<<<<< HEAD
test("settings profile fields follow the shared authenticated user", async () => {
  const settings = await source("components/Settings.jsx");
=======
test('settings profile fields follow the shared authenticated user', async () => {
  const settings = await source('components/Settings.jsx');
>>>>>>> 0dca377 (Changes done)
  assert.match(settings, /useWorkspace\(/);
  assert.match(settings, /\},\s*\[user\]\s*\)/);
  assert.doesNotMatch(settings, /fetch\("\/api\/auth\/me",\s*\{\s*cache:/);
});

<<<<<<< HEAD
test("settings clears previous account profile values during account transitions", async () => {
  const settings = await source("components/Settings.jsx");
  assert.match(settings, /setName\(user\?\.name \|\| ""\)/);
  assert.match(settings, /setEmail\(user\?\.email \|\| ""\)/);
  assert.match(settings, /setPhoto\(user\?\.photo \|\| ""\)/);
});

test("database connection failures reset the cached promise for retry", async () => {
  const db = await source("lib/db.js");
  assert.match(db, /cached\.promise\s*=\s*null/);
  assert.match(db, /cached\.conn\s*=\s*null/);
});
test("mutating APIs reject malformed JSON with a client error", async () => {
  for (const file of [
    "app/api/auth/login/route.js",
    "app/api/auth/register/route.js",
    "app/api/auth/me/route.js",
    "app/api/projects/route.js",
    "app/api/projects/[id]/route.js",
=======
test('settings clears previous account profile values during account transitions', async () => {
  const settings = await source('components/Settings.jsx');
  assert.match(settings, /setName\(user\?\.name \|\| ['"]{2}\)/);
  assert.match(settings, /setEmail\(user\?\.email \|\| ['"]{2}\)/);
  assert.match(settings, /setPhoto\(user\?\.photo \|\| ['"]{2}\)/);
});

test('database connection failures reset the cached promise for retry', async () => {
  const db = await source('lib/db.js');
  assert.match(db, /cached\.promise\s*=\s*null/);
  assert.match(db, /cached\.conn\s*=\s*null/);
});
test('mutating APIs reject malformed JSON with a client error', async () => {
  for (const file of [
    'app/api/auth/login/route.js',
    'app/api/auth/register/route.js',
    'app/api/auth/me/route.js',
    'app/api/projects/route.js',
    'app/api/projects/[id]/route.js',
>>>>>>> 0dca377 (Changes done)
  ]) {
    const code = await source(file);
    assert.match(code, /Invalid JSON body\./, file);
    assert.match(code, /status:\s*400/, file);
  }
});
<<<<<<< HEAD
test("profile photo updates are type- and size-limited", async () => {
  const route = await source("app/api/auth/me/route.js");
  assert.ok(route.includes("data:image\\/(png|jpeg|webp|gif)"));
  assert.match(route, /1_500_000/);
});

test("theme changes update shared user state and persist the server response", async () => {
  const settings = await source("components/Settings.jsx");
  const provider = await source("context/WorkspaceContext.jsx");
  const shell = await source("components/AppShell.jsx");
  assert.match(provider, /const value = \{\s*user,\s*setUser,/);
  assert.match(
    settings,
    /setUser\(\(current\) => withThemePreference\(current, value\)\)/,
  );
  assert.match(settings, /savePreferences\(\{ theme: value \}\)/);
  assert.match(settings, /lastSavedTheme\.current = value/);
  assert.match(
  shell,
  /document\.documentElement\.dataset\.theme\s*=\s*user\?\.preferences\?\.theme\s*\|\|\s*"light"/,
);
});

test("theme preference merge preserves other account preferences through ten alternating cycles", async () => {
  const helperSource = await source("lib/themePreference.js");
  const helperUrl = `data:text/javascript;base64,${Buffer.from(helperSource).toString("base64")}`;
  const { withThemePreference } = await import(helperUrl);
  let user = {
    id: "user-1",
    preferences: {
      theme: "light",
=======
test('profile photo updates are type- and size-limited', async () => {
  const route = await source('app/api/auth/me/route.js');
  assert.ok(route.includes('data:image\\/(png|jpeg|webp|gif)'));
  assert.match(route, /1_500_000/);
});

test('theme changes update shared user state and persist the server response', async () => {
  const settings = await source('components/Settings.jsx');
  const provider = await source('context/WorkspaceContext.jsx');
  const shell = await source('components/AppShell.jsx');
  assert.match(provider, /const value = \{\s*user,\s*setUser,/);
  assert.match(settings, /setUser\(\(current\) => withThemePreference\(current, value\)\)/);
  assert.match(settings, /savePreferences\(\{ theme: value \}\)/);
  assert.match(settings, /lastSavedTheme\.current = value/);
  assert.match(
    shell,
    /document\.documentElement\.dataset\.theme\s*=\s*user\?\.preferences\?\.theme\s*\|\|\s*['"]light['"]/,
  );
});

test('theme preference merge preserves other account preferences through ten alternating cycles', async () => {
  const helperSource = await source('lib/themePreference.js');
  const helperUrl = `data:text/javascript;base64,${Buffer.from(helperSource).toString('base64')}`;
  const { withThemePreference } = await import(helperUrl);
  let user = {
    id: 'user-1',
    preferences: {
      theme: 'light',
>>>>>>> 0dca377 (Changes done)
      sidebarCollapsed: true,
      notifications: false,
    },
  };
  for (let cycle = 0; cycle < 10; cycle += 1) {
<<<<<<< HEAD
    const nextTheme = cycle % 2 === 0 ? "dark" : "light";
=======
    const nextTheme = cycle % 2 === 0 ? 'dark' : 'light';
>>>>>>> 0dca377 (Changes done)
    user = withThemePreference(user, nextTheme);
    assert.equal(user.preferences.theme, nextTheme, `cycle ${cycle + 1}`);
    assert.equal(
      user.preferences.sidebarCollapsed,
      true,
      `sidebar preserved in cycle ${cycle + 1}`,
    );
    assert.equal(
      user.preferences.notifications,
      false,
      `notifications preserved in cycle ${cycle + 1}`,
    );
  }
<<<<<<< HEAD
  assert.equal(withThemePreference(null, "dark"), null);
=======
  assert.equal(withThemePreference(null, 'dark'), null);
>>>>>>> 0dca377 (Changes done)
});
