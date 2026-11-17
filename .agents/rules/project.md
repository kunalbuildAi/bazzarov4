---
trigger: always_on
---

# BAZZARO Project Rules

- **Pre-finish command**: Run `npm run build` and ensure exit code 0 before declaring any task complete.
- **Protected paths**: Never edit `dist/`, `.astro/`, `node_modules/`, `package-lock.json`, or `.env*` files directly.
- **Material truth**: All jewellery is strictly **Surgical 316L Stainless Steel**. Never state gold, 18K gold, or vermeil metallurgy. Color is `Gold-Tone` or `Metallic`.
- **Domain**: Production domain is strictly `https://bazzaro.in`. Never introduce `bazzaro.com`.
- **No placeholders**: Write complete, working code. Never leave TODOs, stubs, or placeholder comments.
- **Images**: Follow image rules in global configuration. Use authentic studio packshots in `public/images/products/`. No AI-generated slop or text artifacts.
- **Imports & Aliases**: Use `@/` alias for root resolution. Use shims in `src/shims/` when adapting Next.js primitives.
