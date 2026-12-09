## Rules

- Scroll animations must be CSS scroll-driven (`animation-timeline: view()` / `scroll()`), never JavaScript that adds classes or inline styles to page elements: script-driven mutation runs before the lazily loaded route hydrates and produces React hydration mismatches.
- The whole site stays on a white background; separate sections with thin borders instead of colored or dark blocks.
- Do not add 3D scenes, gradient-shine headline text, or tilt/parallax card gimmicks — the user rejected them as looking AI-generated.
- Keep About's decorative SVG and static profile comparison local to its route, with CSS-only timelines and semantic table markup, so its visual storytelling stays accessible without client-side animation logic.

