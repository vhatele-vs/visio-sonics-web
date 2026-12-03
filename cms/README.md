# Sanity Studio (Visio Sonics)

The Studio manages published Case Studies and Service Pages. The Next.js site reads them through `@sanity/client` using `SANITY_PROJECT_ID` and `SANITY_DATASET` (defaults: `bhdds6xi` / `production`). Published content is revalidated every 300 seconds, and local project copy remains as an outage fallback.

## Run the Studio

From the repository root, use Node.js 22.12 or later:

```powershell
npm.cmd --prefix cms ci
npm.cmd --prefix cms run dev
```

Open [Visio Sonics Studio](http://localhost:3333), sign in to Sanity, and edit **Case studies** or **Service pages**.

## Content notes

- **Case studies** drive `/projects`, `/projects/[slug]`, and the homepage “Selected Work” section. Slugs must be lowercase letters, digits, and hyphens. The Luxury Residence document should use the slug `luxury-residence` so it continues to match the local fallback copy and existing URL.
- **Service pages** drive `/services/[slug]` and the “In Detail” index on `/services`.
- Every image requires alt text; photography should be client-approved and correctly licensed.
- The dataset is public. Publish only copy and imagery approved for public viewing. Drafts, confidential material, or future write/preview tokens require a private dataset and server-only credentials.

## Deploying content

Publishing in the Studio does not redeploy the website. The site revalidates on its 300-second cache window. To publish the Studio itself, deploy it with `npm.cmd --prefix cms run deploy` after signing in; an embedded Studio route is not included in the website.

- [Sanity Studio development](https://www.sanity.io/docs/studio/development)
- [Sanity image URLs](https://www.sanity.io/docs/image-urls)
