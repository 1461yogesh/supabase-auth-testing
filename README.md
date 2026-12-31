![Supabase Auth Testing project banner](assets/project-banner.svg)

<div align="center">
  <h1>🔐 Supabase Auth Testing</h1>
  <p><strong>A practical testbed for experimenting with Supabase Authentication and validating user sign-in flows.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-E34F26?style=for-the-badge" alt="HTML CSS JavaScript" />
    <img src="https://img.shields.io/badge/Backend-Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/Purpose-Learning%20%26%20Testing-3B82F6?style=for-the-badge" alt="Learning and Testing" />
  </p>
</div>

---

## About the project

**Supabase Auth Testing** (`supabase-auth-testing`) is a lightweight project for exploring and validating authentication behavior with [Supabase](https://supabase.com/). It is used to test how authentication is configured, how sessions persist across refreshes, and how an application handles successful and unsuccessful auth requests.

This repository is intended for testing and learning. Available flows depend on the code and providers configured in your connected Supabase project.

## Testing checklist and modules

| Module | What it covers |
|---|---|
| Sign-up | Register new users with email and password |
| Sign-in | Authenticate with valid credentials and handle invalid input errors |
| Sign-out | Clear active sessions and restrict access afterward |
| Session persistence | Maintain signed-in state after page refresh |
| Password reset | Verify recovery links and reset flows when enabled |
| Email confirmation | Test confirmation links when enabled in Supabase |
| OAuth providers | Validate third-party provider login flows when configured |
| Protected pages | Restrict access to signed-in users and redirect expired sessions |

## Technology stack

| Technology | Role |
|---|---|
| HTML, CSS, JavaScript | Frontend forms, session checks, and protected views |
| Supabase Auth | User identity, sessions, and OAuth providers |
| Git and GitHub | Version control |

## Architecture

```text
Browser
  │
  ├── Auth forms & protected views
  └── Supabase client
        └── Supabase Auth (sessions, recovery, OAuth)
```

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/1461yogesh/supabase-auth-testing.git
cd supabase-auth-testing
```

### 2. Configure Supabase credentials

1. Create a project at [Supabase](https://supabase.com/).
2. Open your project's API settings and copy the **Project URL** and **publishable/anon key**.
3. Configure them using the variable names expected by the application. For a Vite-based setup, use `.env.local`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
```

Do not commit `.env.local` or real user credentials to Git.

### 3. Start the application

If the repository includes a `package.json`:

```bash
npm install
npm run dev
```

For a static HTML setup, run a local HTTP server:

```bash
python -m http.server 5500
```

## Security notes

- Never place the Supabase `service_role` key in frontend code or a public repository.
- Use the public anon/publishable key in the client and enforce Row Level Security (RLS) on any exposed database tables.
- Keep OAuth secrets and other privileged credentials server-side or inside the provider dashboard.
- Avoid logging passwords, access tokens, or refresh tokens.
- Use test accounts rather than production user credentials.

## Troubleshooting

| Problem | Things to check |
|---|---|
| Invalid API key or project URL | Verify the URL, public key, and expected environment variable names |
| Email confirmation or reset link fails | Check Supabase Auth URL settings, redirect URLs, and email-provider configuration |
| OAuth redirect error | Confirm provider callback/redirect URLs match Supabase Auth settings |
| User can access unauthorized data | Review RLS policies and test with separate accounts |
| Session does not persist | Inspect client initialization, browser storage, and console errors |

## Developer and license

**Developer:** [Yogesh Kumar](https://github.com/1461yogesh)  
**Repository:** [1461yogesh/supabase-auth-testing](https://github.com/1461yogesh/supabase-auth-testing)  
**License:** Add a `LICENSE` file if you want to define permissions for reuse and redistribution.

---

<div align="center">
  <strong>Supabase Auth Testing — Verify Every Auth Flow.</strong>
  <p><sub>Built as a learning and testing project for Supabase Authentication.</sub></p>
</div>