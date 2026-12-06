# NEXORA AI — v1 UI foundation

Mobile-first bilingual (Turkish/English) front-end prototype for an all-in-one AI creative platform.

## Included
- Responsive dashboard and mobile navigation
- Turkish / English language switch
- Studio navigation: Image, Video, Music, Voice, Text
- Prompt workspace and result placeholder
- PWA manifest and app icon
- No paid services or API keys required

## Important: current limitations
This release is a **front-end prototype**, not a functioning AI generator. The Generate action intentionally explains that no provider is connected. Authentication, database, file uploads, credits, AI generation, and payments are not implemented yet.

## Deploy free with GitHub Pages
1. Create a new public GitHub repository named `nexora-ai`.
2. Upload all files in this folder to the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Open the published Pages URL after deployment completes.

## Phone workflow
You can do the upload from the GitHub Android app or the mobile browser. For editing many files, use GitHub's web editor or upload the ZIP contents from your phone.

## Next engineering phase
1. Create a separate Supabase project.
2. Add Supabase Auth and database tables with Row Level Security.
3. Build server-side Edge Functions for provider calls. Never put secret API keys in browser JavaScript.
4. Add one real AI text provider first, then image generation.
5. Add job tracking and storage before video/audio integrations.
6. Implement credit ledger and payment subscriptions only after real provider costs are measured.

## Design
Black / neon purple / electric blue. Brand: NEXORA AI. Tagline: CREATE BEYOND LIMITS.
