<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Akonta website
- Keep the two pages on the existing TanStack file router, with shared navigation and footer in the root layout, so the application retains supported routing and SSR.
- Preserve supplied model tables in src/data/financials.json and the supplied pitch source in src/data/home.json; do not derive or silently correct financial figures, because exact source fidelity is required.
- Centralize headline appraisal values and precomputed scenarios in src/data/model.ts to prevent divergence between pages.
- Store scenario and statement selections in optional URL search fields to keep data room states shareable.
- Use semantic green, gold, cream and loss tokens in src/styles.css, and use the asset pointer for the notebook illustration to keep media out of Git.
- Team entries carry their own CDN image pointer, black-background portraits with full-head framing and accurate alt text; label remaining temporary portraits or initial avatars accurately. Use only supplied LinkedIn URLs for external Connect links, opening safely in a new tab.
- Team cards follow the supplied circular-portrait reference with centered sans-serif headings; retain Akonta semantic colors and keep descriptive reading text legible across both pages.
- Home stays a concise overview with photos and the intro video; detailed figures belong on /financials so the home page is not overloaded.
- The header and footer use the uploaded logo pointer (src/assets/akonta-logo.png.asset.json) via the shared Brand component, so branding stays consistent.
- Demo app pages live under src/routes/_authenticated/ (client-only gate to /auth) and read static sample data from src/data/demo.ts; no per-user tables, because all users share one sample business.
- Signed-in users get an app-only header/footer and are redirected from / and /financials to /dashboard, because the demo is for using the product, not the pitch.
