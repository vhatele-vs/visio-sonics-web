This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## HubSpot project enquiries

The **Submit Project Enquiry** button on `/contact` sends submissions to the published HubSpot form. It sends the full name to `firstname` (**Full Names** on the published form), the email to `email`, the optional phone to `phone`, and the project type, location, timeline, and enquiry to `message` (**Share Your Vision**). The published form labels the `lastname` contact property **Project Type**, so the website leaves that property out to preserve existing contact surnames.

Copy `portalId` and `formId` from the published form's embed code. Set `HUBSPOT_PORTAL_ID` and `HUBSPOT_PROJECT_ENQUIRY_FORM_ID` in the Vercel Preview environment, then deploy and submit a test from `/contact#project-enquiry`. Confirm the test appears under **Marketing → Forms → [your form] → Submissions** before using the integration in production. Use `.env.local` for local testing.

[Create and share a HubSpot form](https://knowledge.hubspot.com/forms/create-and-edit-forms) · [HubSpot Forms API](https://developers.hubspot.com/docs/api-reference/legacy/marketing/forms/v3-legacy/submit-data-unauthenticated)

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
