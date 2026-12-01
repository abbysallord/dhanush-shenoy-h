# Browser-based blog

## Writing online

Open [Dhanush’s notebook](https://dshenoyh-notebook.sanity.studio/) and sign in with your Sanity account. Select **All articles → Create**, write and preview the post, generate its URL in **Details**, and click **Publish**. Posts appear at [dshenoyh.in/blog](https://www.dshenoyh.in/blog), allowing up to about 60 seconds for caching. Editing an existing post creates a draft; click Publish again when the changes are ready. Daily writing does not require a terminal, a running local server, or a website deployment.

The hosted Studio previews against `https://www.dshenoyh.in`. When deploying changes to the Studio application itself, use `SANITY_STUDIO_PREVIEW_URL=https://www.dshenoyh.in npm --prefix studio run deploy`. The local development environment can keep using localhost.

Sanity's hosted editor opens through its dashboard. Vercel also has `SANITY_STUDIO_PREVIEW_ORIGIN=https://www.sanity.io` so the preview can receive messages from that exact origin. Local development does not need this additional setting. Draft messages must still come from the parent window and a configured origin.

The portfolio now links to `/blog`. Articles have real `/blog/article-name` URLs, server-rendered content and metadata, an RSS feed, and a dynamic sitemap. Sanity Studio is a separate app in `studio/`; its editor is not shipped to readers. The existing portfolio remains a React/Vite app.

## Activate Sanity

1. Create a free account/project at [Sanity Manage](https://www.sanity.io/manage).
2. Create a **public** dataset called `production`. Copy the project ID. No API token is needed for this integration.
3. Copy `.env.example` to `.env` in the repository root, and `studio/.env.example` to `studio/.env`.
4. Set the same project ID and dataset in both files. The prefixes intentionally differ:

| Root `.env` / Vercel runtime | `studio/.env` / Studio build |
| --- | --- |
| `SANITY_PROJECT_ID` | `SANITY_STUDIO_PROJECT_ID` |
| `SANITY_DATASET=production` | `SANITY_STUDIO_DATASET=production` |
| `SANITY_STUDIO_URL=http://localhost:3333` | `SANITY_STUDIO_PREVIEW_URL=http://localhost:5173` |
| `SITE_URL=https://www.dshenoyh.in` | — |

Use matching hostnames: `localhost` and `127.0.0.1` are different origins. The preview only accepts messages from the exact configured Studio origin.

Install and run:

```sh
npm ci
npm ci --prefix studio
npm run dev
```

In a second terminal:

```sh
npm run studio:dev
```

Open `http://localhost:3333` and sign in to Sanity. If asked, add `http://localhost:3333` to the project's CORS origins with credentials enabled. The site reads published posts on the server and does not need a credentialed browser CORS origin.

Node.js 22.12 or newer is required for Studio. Without a project ID the public blog has an empty state; Studio intentionally asks for configuration instead of pretending to save posts.

## Write and publish

1. In Studio, select **All articles → Create**.
2. Write a title and short introduction. Add an optional cover image.
3. Write the article in the rich-text editor. Insert images, code blocks, quotes, lists, links, and callouts. Image descriptions are required; captions and credits are optional. Uploaded images support crop/hotspot controls.
4. In **Details**, generate the article URL, choose topics, and check the publication date. Keep a published URL stable after sharing it.
5. Open the document's **Preview** tab. Choose desktop or mobile width. This uses the same renderer as the public article; you can open Write and Preview side by side using Studio's split-pane controls.
6. Sanity saves edits as drafts. Click **Publish** when ready. Unpublish through the document menu if needed.

Publishing or editing a post does not require a Git push or a site rebuild. On Vercel, public pages can be cached for up to 60 seconds. The article, index, feed, and sitemap query published content directly. Drafts and release versions are excluded. Future publication dates are rejected by the Studio schema; scheduled publishing/newsletters are not part of this first version.

Draft preview passes the currently displayed document from the authenticated Studio directly to the article iframe. No draft-reading token or preview secret is embedded in the public site, URL, or server response. Preview responses use `no-store` and `noindex`. Sanity image assets are public URLs, including images uploaded to drafts; do not use the image library for private files.

## Deploy

The existing live site responds with Vercel headers. `vercel.json` adds the blog function routes while leaving the portfolio's existing hash routes in place. Deploy this repository to its existing Vercel project with Node 22.x. The build must remain `npm run build`; it produces both `dist/` and the blog renderer in `dist-server/`.

1. In the Vercel project's environment settings, add the four root variables from the table for the desired deployment environment. Preserve the existing Formspree setting.
2. Deploy the writing studio separately with `npm --prefix studio run deploy`. Sign in and choose the Studio hostname. This uploads only the Studio application, not any posts.
3. Set `SANITY_STUDIO_URL` on Vercel to the deployed Studio origin, such as `https://your-notebook.sanity.studio`.
4. Set `SANITY_STUDIO_PREVIEW_URL` in `studio/.env` to `https://www.dshenoyh.in`, then redeploy Studio. If prompted, register the Studio origin in Sanity's CORS settings with credentials enabled.
5. Redeploy the portfolio after changing environment variables. Then publish an article and verify its public page, cover image, RSS entry, and social preview.

The server-rendered blog requires the included Vercel function (or equivalent Node hosting). Uploading only `dist/` to GitHub Pages is not sufficient. Local `npm run preview` serves the built portfolio and blog together at `http://localhost:4173`.

## Verification

```sh
npm run test:blog
npm run studio:build
```

For a build-only Studio check before account setup, use `SANITY_STUDIO_PROJECT_ID=buildcheck npm run studio:build`. This identifier is only a build fixture; it must never be used for a real deployment.

The automated blog tests cover server rendering, metadata, script escaping, draft exclusion, 404/503 responses, RSS, sitemap, and request handling. The queries were also evaluated locally with GROQ against draft/future fixtures. Studio schema extraction and both builds were checked. The fixture server below is **test-only** and is never used by production:

```sh
npm run build
node tests/serve-blog.js
```

Open `http://127.0.0.1:4174/blog` for sample content, `/mobile` for a 390px article frame, and `/preview-test` for the draft-message handshake. Actual Sanity login, uploads, saving, publishing/unpublishing, and the production Vercel deployment still require a real project and end-to-end verification.

Existing root dependency audit findings in `react-snap` and Vite remain outside this blog work. The separate Studio includes patched overrides for vulnerable YAML/TOML/HTTP-client transitive dependencies. Review remaining upstream moderate advisories before a production dependency upgrade.
