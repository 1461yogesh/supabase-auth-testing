# 🔐 Supabase Auth Testing

> A practical testbed for experimenting with Supabase Authentication and checking common user sign-in flows.

![Supabase](https://img.shields.io/badge/Auth-Supabase-3ECF8E?logo=supabase&logoColor=white)
![Purpose](https://img.shields.io/badge/Purpose-Learning%20%26%20Testing-blue)

## 📌 About

**Supabase Auth Testing** (`supabase-auth-testing`) is a small project for exploring and validating authentication behavior with [Supabase](https://supabase.com/). It can be used while learning how authentication is configured, how sessions are handled, and how an application responds to successful and unsuccessful auth requests.

This repository is intended for testing and learning. Available flows depend on the code and providers configured in your Supabase project.

## ✨ Testing Checklist

Use the project to verify the flows implemented in your version:

- [ ] User sign-up with email and password
- [ ] User sign-in with valid credentials
- [ ] Helpful handling of invalid credentials and form validation errors
- [ ] Sign-out and session cleanup
- [ ] Session persistence after page refresh
- [ ] Password reset flow, if implemented and enabled
- [ ] Email confirmation flow, if enabled in Supabase
- [ ] OAuth provider login, if configured
- [ ] Protected-page access for signed-in users only
- [ ] Redirect behavior when a session is missing or expires

## 🛠️ Technology

- **Authentication and backend services:** Supabase Auth
- **Frontend:** Use the framework and languages present in this repository
- **Configuration:** Supabase project URL and public anon/publishable key

## 🚀 Getting Started

### 1. Create a Supabase project

1. Open [Supabase](https://supabase.com/) and create a project.
2. In the Supabase dashboard, open your project's API settings.
3. Copy the **Project URL** and the **publishable key** (or legacy `anon` key, if your project uses it).
4. In Authentication settings, enable only the providers and flows you intend to test.

### 2. Configure environment variables

Add the credentials using the variable names expected by your application. For a Vite-based frontend, a common `.env.local` setup is:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
```

Do not commit real secrets or personal credentials. Add local environment files such as `.env.local` to `.gitignore`. Frontend public keys are designed for client use, but database access must still be secured with proper Row Level Security (RLS) policies where database tables are involved.

### 3. Install dependencies and run

If the repository includes a `package.json`, use the scripts defined there. A typical setup may look like this:

```bash
npm install
npm run dev
```

If your project uses a different tool or a static HTML setup, follow its existing instructions instead. Open the local URL printed by the development server.

### 4. Test the authentication flows

Try each supported flow with a test account. Check both success and failure states, confirm that sign-out removes access to protected views, and inspect browser console/network errors when something fails. Use test data rather than real users' credentials.

## 🔒 Security Notes

- **Never put the Supabase `service_role` key in frontend code or a public repository.**
- Use the public anon/publishable key in the client and rely on correct authorization policies for protected data.
- Enable and test RLS on any database tables exposed to the client.
- Keep OAuth secrets and other privileged credentials server-side or in the relevant provider settings.
- Avoid logging passwords, access tokens, refresh tokens, or private user data.
- Use HTTPS for deployed applications and configure allowed redirect URLs carefully.
- Do not use production user credentials for experiments.

## 🧰 Troubleshooting

| Problem | Things to check |
| --- | --- |
| Invalid API key or project URL | Verify the URL and public key, and confirm the app reads the correct environment variable names. |
| Email confirmation or reset link fails | Check Supabase Auth URL settings, redirect URLs, and email-provider configuration. |
| OAuth redirect error | Confirm the provider settings and callback/redirect URLs match the configured values. |
| User can access data they should not | Review RLS policies and test with separate accounts and unauthenticated sessions. |
| Session does not persist | Inspect the client initialization and session-handling code, then check browser storage and console errors. |

## 🗺️ Possible Improvements

- Add automated tests for success and failure cases.
- Add a clear test report for each auth flow.
- Test multiple roles and protected routes.
- Add accessible loading, success, and error states.
- Document supported providers and required Supabase dashboard settings.

## 👨‍💻 Author

**Yogesh Kumar**  
GitHub: [@1461yogesh](https://github.com/1461yogesh)

## 📄 License

Add a `LICENSE` file if you want to define permissions for reuse and redistribution.

---

*Built as a learning and testing project for Supabase Authentication.*
