# Maintaining the Codeware Coding Club Website

This project uses Next.js App Router, React, TypeScript, Tailwind CSS, GSAP, and Lenis.

## Local development

    npm ci
    npm run dev

Then open http://localhost:3000.

## Content updates

Use the data files in lib/data/ and the site configuration in lib/constants.ts.

- lib/constants.ts — Club and college name, tagline, description, and logo path
- lib/data/socials.ts — Official Codeware social accounts
- lib/data/teams.ts — Technical team categories, descriptions, and confirmed member profiles
- lib/data/events.ts — Event details
- lib/data/blogs.ts — Blog articles

Keep unconfirmed member details, dates, statistics, images, and links out of the site. Store new images in public/images/ and reference them with a local path such as /images/team/member-name.jpg. Do not add an email address until Codeware provides one.

The empty team, events, and blog states are designed to disappear when their data arrays are populated. Blog article pages use the existing /blog/[slug] route and BlogPost type.

Set NEXT_PUBLIC_SITE_URL to the public site origin before deployment so sitemap URLs and robots.txt point to the correct host. The project archive did not include a deployment domain.

## Validation

    npm run lint
    npm run typecheck
    npm run build

No automated test script was present in the supplied package.

## Source reuse

The supplied source archive did not include a LICENSE file. The applicable reuse permissions could not be checked from the provided copy. Retain any required attribution and verify permissions before external distribution.
