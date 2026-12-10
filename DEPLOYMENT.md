# GitHub Pages deployment

The default branch, `master`, contains Angular 17 source code. The Angular 15 and 16 source branches remain independent. The Legacy Popover demos workflow builds all three applications, combines the results and commits only compiled static website files to `gh-pages`. Do not merge `gh-pages` into a source branch.

The workflow uses the built-in GitHub Actions token with Contents write permission limited to the publish job, and publishes the identical assembled site as a Pages artifact using the official deployment action. No PAT or custom secret is required.

## One-time setup

1. In [Settings > Pages](https://github.com/actionanand/ar-popover/settings/pages), set Source to **GitHub Actions**.
2. In Settings > Environments > github-pages, permit deployments from master if branch restrictions exist.
3. Run Legacy Popover demos from master. The workflow creates gh-pages automatically, even if Pages still needs to be enabled.
4. If deployment fails because Pages is not configured, correct the settings and rerun the failed deploy job.

GitHub Actions is the publishing source, not the gh-pages branch: commits using GITHUB_TOKEN do not trigger branch-based Pages builds. The gh-pages branch remains a browsable copy of the compiled site.

Subsequent pushes to master rebuild and publish all three versions. To publish changes to older compatibility branches, manually dispatch the workflow from master.

The output contains index.html, .nojekyll, LICENSE.txt and angular-15, angular-16 and angular-17 directories. No npm releases or TypeScript source files are pushed to gh-pages.
