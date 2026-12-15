# MohamedRF profile

Open [preview.html](./preview.html) locally. It mirrors the [README](./README.md) with a local snapshot of the Chennai Coast chart. GitHub controls final spacing and image caching. The live README uses the output branch and displays the chart after the first successful workflow run.

## Editing

- Mirror the README in the preview's main element. Use `assets/preview-coast.svg` for the local chart. Refresh that snapshot with chennai-coast.svg from the output branch.
- Keep the four featured repositories in sync with the list in [the activity script](./.github/projects.mjs). Update both the header and footer when changing contact links.
- The Chennai banner, section icons, cards, chart and signature adapt to the system theme. The banner loops every 24 seconds. Each animated illustration has a reduced-motion picture source that uses the same SVG with the `#still` fragment.
- The technology icons are from [Devicon v2.18.0](https://github.com/devicons/devicon/tree/v2.18.0) under the [MIT license](./assets/devicon/LICENSE). The Rust icon includes a light fill for dark mode.

## Daily activity

[Refresh profile activity](./.github/workflows/activity.yml) runs daily at 00:17 UTC, manually, or when its workflow, scripts or tests change on main or master. The job runs offline tests, generates the Chennai Coast chart and reads project pushes and releases. It publishes both graphics together on the output branch.

[Chennai Coast](./.github/coast.mjs) reads GitHub's contribution calendar with the built-in Actions token. Each day with at least one contribution counts once. Bars follow calendar weeks from oldest to newest, including partial weeks at the edges. Terracotta marks seven active days. Totals reflect activity visible to the workflow and may differ from the signed-in profile. The sailboat changes direction every ten seconds unless reduced motion is enabled.

The workflow still publishes `projects.svg` separately for existing links. The README shows only the Chennai Coast chart. The separate activity graphic sorts repositories by last push in UTC. If a public repository has no latest release, the release endpoint returns 404. The release column appears when at least one project has a release. Long or nonstandard tags use the publication date. Other request failures or invalid data stop the update before publication, leaving the last snapshot available.

Use Node.js 22 or newer. Run `node --test .github/projects.test.mjs .github/coast.test.mjs` for offline tests. To inspect the live SVG without publishing, run `node --input-type=module -e "import { projectActivity } from './.github/projects.mjs'; console.log(await projectActivity())"` from the repository root.

## Publishing

After pushing to MohamedRF/MohamedRF, verify the first workflow run and both chennai-coast.svg and projects.svg on the output branch. Review the public profile in both themes once the image cache refreshes. Account bio and pin order are separate GitHub settings.
