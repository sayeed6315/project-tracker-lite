# Project Tracker Lite

A beginner-friendly Next.js project tracker with MongoDB persistence and JWT authentication.

## Requirements

- Node.js 20 or newer
- MongoDB Atlas account or a local MongoDB server

## 1. Install dependencies

Open this folder in VS Code / terminal:

```bash
npm install
```

## 2. Configure MongoDB and JWT

Create a file named `.env.local` in the project root. Copy the values from `.env.example` and replace the placeholders:

```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/project_tracker_lite?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret_at_least_32_characters
```

Use your own MongoDB connection string. In MongoDB Atlas, create a database user and allow your development IP address in Network Access. Do not commit `.env.local` to GitHub.

To generate a strong JWT secret in PowerShell:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## 3. Run the app

```bash
npm run dev
```

Open http://localhost:3000. Create an account from the Sign Up page, then log in.

## Authentication and data storage

- Registration and login are handled by Next.js API routes.
- Passwords are hashed with bcryptjs before being stored.
- A signed JWT is stored in an HTTP-only cookie (7-day expiry).
- A MongoDB Session document is created for every successful login or registration. It stores the user ID, SHA-256 hash of the JWT, expiry and revocation timestamp; the raw JWT is not stored in MongoDB.
- Each protected request verifies the JWT and checks the matching, unrevoked, unexpired MongoDB session.
- Logout revokes the session in MongoDB before clearing the cookie.
- Protected API routes verify the JWT and load the current user.
- Projects and their tasks are stored in MongoDB.
- Every project query is scoped to the authenticated user's MongoDB user ID.
- Project data is fetched from `/api/projects`; browser localStorage is not used as the project database.
- Logout clears the authentication cookie.

## Frontend routes

| Route            | Purpose                                              |
| ---------------- | ---------------------------------------------------- |
| `/`              | Redirects to `/login`                                |
| `/login`         | Sign in page                                         |
| `/signup`        | Account registration page                            |
| `/dashboard`     | Main dashboard (requires a valid session)            |
| `/projects`      | Project list (requires a valid session)              |
| `/projects/[id]` | Project details and tasks (requires a valid session) |
| `/settings`      | Profile and preferences (requires a valid session)   |

## Main API routes

| Method | Route                | Purpose                                               |
| ------ | -------------------- | ----------------------------------------------------- |
| POST   | `/api/auth/register` | Create an account                                     |
| POST   | `/api/auth/login`    | Log in                                                |
| POST   | `/api/auth/logout`   | Revoke the MongoDB session and clear the login cookie |
| GET    | `/api/auth/me`       | Get the signed-in user's profile                      |
| PATCH  | `/api/auth/me`       | Update profile name/photo                             |
| GET    | `/api/projects`      | List the signed-in user's projects                    |
| POST   | `/api/projects`      | Create a project                                      |
| PATCH  | `/api/projects/:id`  | Update a project and its tasks                        |
| DELETE | `/api/projects/:id`  | Delete a project                                      |

## Build for production

```bash
npm run build
npm start
```

## Important notes

- This project requires a working MongoDB connection and valid `.env.local` values. It will not use seeded demo projects as a fallback.
- The theme choice, sidebar collapsed state, and notification preference remain browser preferences; account credentials, profile details, projects, tasks, and login sessions are stored in MongoDB.
- Profile photos are stored as data URLs in MongoDB for this Lite starter. For a production application, use object storage and store only the image URL in MongoDB.
- Use HTTPS in production. Keep `JWT_SECRET` private and rotate it if exposed.

## MongoDB session records

The `sessions` collection stores a SHA-256 hash of each issued JWT, the owning user ID, expiry, and optional revocation timestamp. The JWT itself is only sent to the browser as an HTTP-only cookie. A MongoDB TTL index cleans up expired session records; authentication also checks expiry directly, so TTL cleanup timing does not determine access. Logging out revokes the session immediately.

## Connect MongoDB Atlas

1. Create a free MongoDB Atlas cluster and open **Database Access** to create a database username and password.
2. Open **Network Access** and add your current IP address for development.
3. Open your cluster and choose **Connect → Drivers → Node.js**. Copy the connection string.
4. In the project root, create `.env.local` (same level as `package.json`) and add:
   ```env
   MONGODB_URI=mongodb+srv://YOUR_DB_USER:YOUR_DB_PASSWORD@YOUR_CLUSTER.mongodb.net/project_tracker_lite?retryWrites=true&w=majority
   JWT_SECRET=YOUR_LONG_RANDOM_SECRET
   ```
5. Replace the username, password and cluster host. URL-encode special characters in the database password (for example `@` becomes `%40`). Do not share `.env.local` or upload it to GitHub.
6. In the terminal run `npm install`, then `npm run dev`. Open `http://localhost:3000/signup`, create a test account, log in, and add a project.
7. In Atlas, use **Browse Collections**. You should see the `users`, `sessions`, and `projects` collections after their first records are created.

Generate a JWT secret in PowerShell:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## Optional project AI assistant

The project-aware AI Assistant uses the OpenAI Responses API. To enable it, add these values to `.env.local`:

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
```

The assistant remains available as a UI when no key is configured, and displays a setup message rather than pretending to send a request. Keep the API key server-side; never expose it through a `NEXT_PUBLIC_` variable.
