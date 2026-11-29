# Sanity case study pilot

The Luxury Residence case study and its Engineering Projects card share the title, category, and summary from one published Sanity document. The case-study page also reads its overview from Sanity. The website controls the project URL, photography, and card placement. Vercel production and previews with unavailable Sanity content use the website's existing copy.

## Edit Luxury Residence

From the repository root, use Node.js 22.12 or later and run:

```powershell
npm.cmd --prefix cms ci
npm.cmd --prefix cms run dev
```

Open [Visio Sonics Studio](http://localhost:3333), sign in to Sanity, then open **Case studies → Luxury Residence**. Edit the copy and select **Publish**. The dataset is public, so publish only copy approved for public viewing.

In a preview build of this branch, open `/projects` and `/projects/luxury-residence` to see the result. The preview revalidates after 60 seconds. If the old copy appears on the first reload after that window, reload again once Vercel has refreshed it. The Studio writes to `bhdds6xi/production`, which is a Sanity dataset name. The live website on Vercel does not read this case study from Sanity.

- [Sanity Studio development](https://www.sanity.io/docs/studio/development)
