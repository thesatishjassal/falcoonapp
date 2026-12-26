# GitHub Actions: build and route checks

The workflow in `.github/workflows/ci.yml` runs for every push and pull request. It installs the locked dependencies, copies the public example configuration for the build, creates a production build, starts that build locally, and checks the sitemap routes, interactive pages, checkout pages, robots rules, canonical metadata and social-preview image. It uses Node.js's built-in test runner; no test package or GitHub secret is required.

## Run the same checks locally

1. Install the project dependencies with `npm ci`.
2. Make sure your local `.env` contains the values from `.env.example` (do not commit `.env`).
3. Run `npm test`.
4. Review the build output and the route smoke-test results. A failed build, non-200 page, missing title/canonical, incorrect robots directive or missing social image fails the command.

## Use the workflow on GitHub

1. Push a branch or open a pull request. GitHub starts **Build and smoke-test** automatically.
2. Open the repository's **Actions** tab, choose **Build and smoke-test**, then open the run for your commit.
3. Wait for the **Build and smoke-test Falcoon** job. Open the failed step's log if it turns red; fix the reported issue and push again.
4. To require the check before merging, open **Settings → Branches** (or **Rules → Rulesets**), add a rule for the default branch, enable required status checks, and select **Build and smoke-test Falcoon**.

The GitHub runner copies `.env.example` before testing. Vercel uses the same public defaults through `vercel.json`; Vercel project environment variables override those defaults, so set them there if production destinations differ. Never put private credentials in `.env.example` or workflow files.
