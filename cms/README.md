# Sanity case study pilot

The Luxury Residence page can read its title, category, summary, and overview from a single published Sanity document. The route, hero image, and project listing stay in the website. The site uses its existing copy when Sanity is unavailable or unconfigured. Vercel production always uses the existing copy.

1. Create a Sanity Studio using a public dataset such as `preview`. Use a separate Studio directory. Add `caseStudy.mjs` from this folder to the Studio and register its default export in the Studio's `schema.types` array.
2. From the Studio directory, import `luxury-residence.ndjson` using `npx sanity dataset import <absolute-path-to-luxury-residence.ndjson> preview`. The import is public, so use only approved website copy and assets.
3. Set `SANITY_PROJECT_ID` and `SANITY_DATASET` in `.env.local` or in the Vercel Preview environment for the pilot branch. Use the project ID and dataset from step 1. No access token is needed. Redeploy the preview after adding the variables.
4. Open `/projects/luxury-residence` on the preview. Edit the summary in Studio, publish it, then reload after the 60-second revalidation window. A request to a stale page may trigger revalidation before a following reload shows the change.

- [Sanity Studio setup](https://www.sanity.io/docs/setting-up-your-studio)
- [Sanity dataset import](https://www.sanity.io/docs/cli-reference/dataset)
