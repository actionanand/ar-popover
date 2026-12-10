# GitHub Pages deployment

The default branch, `master`, contains Angular 17 source code. The Angular 15 and 16 source branches remain independent. The Legacy Popover demos workflow builds all three applications, combines the results and commits **only compiled static website files** to `gh-pages`. Do not merge `gh-pages` into any source branch.

## One-time setup

1. Create a GitHub fine-grained personal access token limited to `actionanand/ar-popover`, with repository Contents: Read and write. Use an account authorized to publish Pages with a verified email address.
2. Save it as the repository Actions secret `PAGES_DEPLOY_TOKEN` under Settings → Secrets and variables → Actions. Never store it in source code. The default GITHUB_TOKEN is not sufficient for triggering a branch-based Pages build.
3. Run the Legacy Popover demos workflow from master. The workflow creates gh-pages automatically if it does not exist and otherwise updates it without force pushing.
4. In Settings → Pages, select Deploy from a branch, branch gh-pages, folder /(root), and Save.
5. Verify the GitHub Pages build and deployment run.

Subsequent pushes to master rebuild and publish the three demo versions. Changes to older compatibility branches can be published by manually dispatching the workflow from master. The token needs renewal before expiry.

The output contains index.html, .nojekyll, LICENSE.txt and the angular-15, angular-16 and angular-17 directories. No npm releases or TypeScript source files are pushed to gh-pages.

Official documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
