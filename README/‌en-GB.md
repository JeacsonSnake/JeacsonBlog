# JeacsonBlog -- A simple blog

 [简体中文](/README.md) | [ENGLISH](/README/‌en-GB.md)

URL: [Home | JeacsonBlog](https://blog.jeacsonsnake.com/en/)

Here is the source code for my personal blog. Please contact me to discuss any issues relating to this project.

## Relevant computer technology stacks

- Compiled using `Vuepress` + `Vite`
- Uses the `Vuepress Theme Hope` as the theme
- Hosted on `GitHub Pages`
- Automated deployment via `GitHub Actions`
- Uses `Cloudflare` for DNS proxy services

## Blog Update Schedule & Content

Updates are irregular, update content including but not limited to: Large Language Models (LLMs) \ front-end and back-end development \ computer network \ embedded systems \ robotics related \ the occasional rant, and even various bits of trivia that interest me but may not be particularly practical.

**Added in April 2026:** Trying to set up a blog wiki based on Andrej Karpathy’s LLM Wiki. Subsequently, using `Hermes Agent` to collect wiki data daily to build a self-hosted AI knowledge base.

**Added in August 2026:** Managed to scrape daily and monthly AI industry content and automatically generate analysis reports via using `Hermes Agent`, provide bilingual content in both **Chinese** and **English**. These can be viewed [here](https://blog.jeacsonsnake.com/Scheduled_Automatic_AI_Industry_Analysis_Report/).

**Added in November 2026:** Managed to automatically translate blog posts via using `Hermes Agent`, providing bilingual content in **Chinese** and **English**. These can be viewed [here](https://blog.jeacsonsnake.com/en/).

## License

This repository licenses **code** and **content** separately:

- **Code** (VuePress config and styles under `docs/.vuepress/`, workflows under `.github/`,
  `package.json`, lockfile and other build scripts): **MIT**, see [LICENSE](./LICENSE).
  The MIT license in `LICENSE` applies to the source code only, not to the blog content;
  the "associated documentation files" mentioned in the MIT text means documentation of the
  software itself (e.g. code comments), not the content of this site.
- **Content** (everything under `docs/**` — posts, notes, wiki pages, daily/monthly reports,
  their images and the `/en/` translations): **CC BY-SA 4.0**, full legal text and scope in
  [LICENSE-content](./LICENSE-content).
- **Code snippets authored by the maintainer and embedded in the content**: additionally
  available under **MIT**, unless they come from a third-party source.
- **Third-party material** (reposted articles, course/textbook screenshots, quoted passages):
  remains the property of its respective owners and is **not** covered by the above licenses;
  see [NOTICE](./NOTICE) and the notice at the top of the affected pages.

When reproducing or quoting content from this website, the following attribution format are recommanded:

```text
"JeacsonBlog" by Jeacson SHE, licensed under CC BY-SA 4.0. Source: <webpage URL>
```
