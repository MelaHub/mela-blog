# Mela's blog

Letters on lined paper, built with [Astro](https://astro.build).

## Run it

    npm install
    npm run dev

## Write a letter

Add a Markdown file to `src/content/letters/`. The file name becomes the address.

    ---
    title: "A title"
    description: "One line for the homepage."
    date: 2027-01-10
    doodle: ball        # ball, route, shoe, notebook or pram; optional
    draft: true         # remove this line to publish
    ---

Drafts show up in `npm run dev` and are left out of the published site.
Pushing to `main` builds the site and publishes it to www.pamelagotti.dev.
