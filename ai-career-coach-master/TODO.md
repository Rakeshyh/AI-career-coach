# TODO: Replace Gemini API with OpenAI ChatGPT

## Tasks
- [x] Update package.json: Remove @google/generative-ai, add openai
- [x] Update actions/cover-letter.js: Change imports, initialization, model calls
- [x] Update actions/interview.js: Change imports, initialization, model calls
- [x] Update actions/resume.js: Change imports, initialization, model calls
- [x] Update actions/dashboard.js: Change imports, initialization, model calls
- [x] Update lib/inngest/client.js: Change credentials from gemini to openai
- [x] Update lib/inngest/function.js: Change step.ai.wrap from "gemini" to "openai"
- [x] Install new dependencies
- [x] Test API calls
- [x] Update .env file with OPENAI_API_KEY
