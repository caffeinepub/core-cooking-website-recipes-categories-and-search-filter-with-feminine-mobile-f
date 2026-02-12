# Specification

## Summary
**Goal:** Build a mobile-first, feminine, warm-themed cooking website MVP where users can browse recipes by category and find recipes via keyword search and practical filters.

**Planned changes:**
- Create a Motoko backend recipe model with persistence (title, category, ingredients w/ measurements, prep/cook times, steps, spice-mixing guidance, tips, optional nutrition, optional cover image reference) and seed with example recipes across at least 3 categories.
- Add backend APIs to list categories, list recipes (with sensible limits), fetch a recipe by id/slug, and search/filter by keyword, low spice, quick (< 30 minutes total), vegetarian, diabetic-friendly, and beginner-friendly (combinable).
- Build frontend pages and navigation: Home (categories + featured recipes), Category listing, Recipe detail (all sections), and Search/Filter UI (page or integrated) with results updating without full reloads.
- Use React Query for all data fetching/caching and implement loading, empty, and error (with retry) states for lists, detail, and search.
- Apply a cohesive warm, elegant, feminine, mobile-first theme (avoid blue/purple-dominant palettes) and add basic SEO-friendly structure (semantic headings, page titles, readable slug URLs).
- Add lightweight performance best practices: route-level code-splitting where beneficial, efficient list rendering for ~100 recipes, and serve any generated images as static assets.

**User-visible outcome:** Users can browse from Home to categories and individual recipes, view complete recipe details (ingredients, times, steps, spice guidance, tips, optional nutrition), and search/filter recipes by keyword and cooking needs with responsive, warm-themed UI.
