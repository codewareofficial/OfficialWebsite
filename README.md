# Codeware Coding Club — YCCE Website

The Codeware Coding Club website is built with Next.js App Router, React, TypeScript, Tailwind CSS, GSAP, and Lenis. The site keeps the supplied dark visual style and uses the official Codeware logo in public/images/codeware-logo.png.

## Run locally

    npm ci
    npm run dev

Open http://localhost:3000.

## Routes

- / — Home
- /#about — About section on the home page
- /team — Technical teams and member profiles
- /events — Upcoming events
- /blog — Blog and reusable article routes

## Update content

- Club name, college name, tagline, description, and logo path: lib/constants.ts
- Official social accounts: lib/data/socials.ts
- Team categories, descriptions, confirmed leads, and members: lib/data/teams.ts
- Events: lib/data/events.ts
- Blog posts: lib/data/blogs.ts

The teams, events, and blog files are the single sources of truth for their pages. They currently contain no member profiles, events, or posts. Add only confirmed information. Put future photos in public/images/ and use their local paths in the data files.

Set NEXT_PUBLIC_SITE_URL to the deployed site origin before building for deployment. The sitemap and robots metadata use this value; without it the sitemap is intentionally empty rather than listing a made-up domain.

## Checks

    npm run lint
    npm run typecheck
    npm run build

There is no automated test script in the supplied package.

## Reuse note

No LICENSE file was included in the supplied source archive, so the original source reuse terms could not be verified from that copy. Preserve any required attribution and confirm the applicable reuse permissions before distributing the site.
