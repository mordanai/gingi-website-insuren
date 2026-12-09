import { SITE } from "./site";

// Shown by the server when a page fails to render. Plain HTML so it works even when the app does not.
export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="he" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <title>העמוד לא נטען | ${SITE.name}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 16px/1.6 Heebo, system-ui, -apple-system, "Segoe UI", Arial, sans-serif; background: #fff; color: #2b2724; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      img { width: 72px; height: 72px; }
      h1 { font-size: 1.4rem; margin: 1.25rem 0 0.5rem; }
      p { color: #6b625c; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.6rem 1.2rem; border-radius: 999px; font: inherit; font-weight: 700; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #c4501b; color: #fff; }
      .secondary { background: #fff; color: #2b2724; border-color: #2b2724; }
    </style>
  </head>
  <body>
    <div class="card">
      <img src="/logo.png" alt="" />
      <h1>העמוד לא נטען</h1>
      <p>משהו השתבש אצלנו. אפשר לנסות שוב, לחזור לדף הבית או להתקשר אלינו: <a href="tel:+${SITE.phoneIntl}" dir="ltr" style="padding:0;border:0;color:#c4501b">${SITE.phoneDisplay}</a></p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">לנסות שוב</button>
        <a class="secondary" href="/">לדף הבית</a>
      </div>
    </div>
  </body>
</html>`;
}
