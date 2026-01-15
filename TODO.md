# TODO: Resolve Errors and Run ai-career-coach-master Successfully

## Tasks
- [x] Move project out of OneDrive to avoid EPERM on prisma generate (Windows/OneDrive file locking issue)
- [x] Ensure .env has OPENAI_API_KEY (starts with sk-) and DATABASE_URL (PostgreSQL connection string)
- [x] Cd to ai-career-coach-master directory
- [x] Run npx prisma generate manually (avoid postinstall)
- [x] Run npm run dev and verify no OPENAI_API_KEY error
- [x] Fix OPENAI_API_KEY runtime error (check .env file, ensure key starts with sk-, restart server if needed)
- [x] Test app functionality (dashboard, etc.)
