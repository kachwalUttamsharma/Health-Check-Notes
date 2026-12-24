# WellnessLab — CI/CD and Cloud Deployment Guide

A practical guide to developing, testing, and deploying the WellnessLab React application using GitHub with **Azure DevOps** or **AWS**.

This guide covers two cloud deployment choices:

1. **Azure:** GitHub → Azure Pipelines → Azure Static Web Apps.
2. **AWS:** GitHub → AWS Amplify Hosting (managed CI/CD), with an alternative AWS CodePipeline + CodeBuild + S3 + CloudFront architecture.

The application is built with React and Vite. It is a client-side single-page application (SPA).

---

## 1. Application overview

WellnessLab is a React application containing health and wellness calculators:

- BMI
- BMR
- TDEE
- Protein requirements
- Calorie deficit planning
- Running pace and speed

### Technology stack

| Area | Technology |
|---|---|
| UI | React |
| Build tool | Vite |
| Language | JavaScript / JSX |
| Routing | React Router |
| Source control | Git and GitHub |
| CI | GitHub Actions or Azure Pipelines |
| Azure hosting | Azure Static Web Apps |
| AWS managed hosting | AWS Amplify Hosting |
| AWS infrastructure option | CodePipeline, CodeBuild, S3, CloudFront |

### Local development

Prerequisites:

- Node.js LTS (use a version supported by the Vite version in `package.json`)
- npm
- Git
- A GitHub account with access to the repository

Clone the repository:

```bash
git clone https://github.com/kachwalUttamsharma/Health-Check-Notes.git
cd Health-Check-Notes
```

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

### Available npm scripts

The project currently defines these scripts:

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local Vite development server |
| `npm run lint` | Run Oxlint |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build locally |

Always run the lint and build checks before opening a pull request:

```bash
npm run lint
npm run build
```

The production output is written to the `dist/` directory. Deploy `dist/`, not the source directory.

---

## 2. GitHub repository and branch strategy

Repository:

`https://github.com/kachwalUttamsharma/Health-Check-Notes`

Recommended branch model:

```text
feature/<short-description>
          |
          | Pull request
          v
       staging
          |
          | Pull request after validation
          v
        master
          |
          v
    Production deployment
```

### Branch responsibilities

| Branch | Purpose | Deployment |
|---|---|---|
| `feature/*` | Individual feature or bug fix | Preview or validation build |
| `staging` | Integration and acceptance testing | Staging environment, if configured |
| `master` | Approved production code | Production environment |

### Typical development flow

1. Update the local `staging` branch.
2. Create a feature branch.
3. Implement the feature.
4. Run lint and production build locally.
5. Push the feature branch to GitHub.
6. Open a pull request from the feature branch into `staging`.
7. Wait for CI checks to pass and merge the pull request.
8. Test the integrated application in staging.
9. Open a pull request from `staging` into `master`.
10. Merge after validation. The production deployment pipeline runs from `master`.

Example:

```bash
git fetch origin
git switch staging
git pull origin staging
git switch -c feature/new-calculator

# Make changes, then verify
npm run lint
npm run build

git add .
git commit -m "feat: add new calculator"
git push -u origin feature/new-calculator
```

Open the pull request in GitHub. Do not push directly to protected branches if repository rules require pull requests.

### GitHub protection recommendations

Configure repository rulesets or branch protection for `staging` and `master`:

- Require pull requests before merging.
- Require the `build` CI check to pass.
- Require conversations to be resolved.
- Restrict direct pushes where appropriate.
- Keep production deployment limited to the production branch.

For a solo project, an approval count of zero can be used if you need to merge your own pull requests, while still requiring CI checks.

---

## 3. CI versus CD

CI and CD solve different parts of the delivery process.

### Continuous Integration (CI)

CI automatically checks proposed code changes.

Typical stages:

```text
Developer pushes code
        |
        v
GitHub receives commit / PR
        |
        v
Install dependencies
        |
        v
Run lint
        |
        v
Build React application
        |
        v
Report pass or failure
```

A failed lint or build check should prevent the pull request from being merged.

### Continuous Deployment (CD)

CD publishes a validated build to an environment.

```text
Approved code reaches deployment branch
        |
        v
CI checks pass
        |
        v
Create production build
        |
        v
Upload static build output
        |
        v
Hosting platform publishes application
        |
        v
Verify deployed URL
```

A useful separation is:

- CI runs on pull requests and branch pushes.
- Staging deployment runs from `staging`.
- Production deployment runs from `master`.

---

# Part A — Azure DevOps deployment

## 4. Azure architecture

The recommended Azure setup for this static React application is:

```text
GitHub repository
       |
       | Push / Pull Request
       v
Azure DevOps Pipeline
       |
       +--> npm ci
       |
       +--> npm run lint
       |
       +--> npm run build
       |
       +--> Publish dist artifact
                    |
                    v
          Azure Static Web Apps
                    |
                    v
             Public website
```

Azure DevOps provides the pipeline orchestration. Azure Static Web Apps hosts the built React application.

> Azure DevOps and Azure Static Web Apps are separate Azure services. The pipeline builds the application and deploys the generated static files to Static Web Apps.

## 5. Create Azure resources

1. Sign in to the [Azure Portal](https://portal.azure.com/).
2. Create a resource group, for example `rg-wellnesslab`.
3. Create an **Azure Static Web App**.
4. Choose a plan appropriate for your usage.
5. Select a deployment source/workflow compatible with your intended Azure DevOps pipeline.
6. Configure the app location as the repository root.
7. Configure the output location as `dist`.

If you use Azure DevOps rather than GitHub Actions for deployment, obtain the Static Web Apps deployment token from the Static Web App's deployment-management settings. Store it as a secret in Azure DevOps; do not commit it to Git.

## 6. Connect GitHub to Azure DevOps

1. Open [Azure DevOps](https://dev.azure.com/).
2. Create an organization if you do not already have one.
3. Create a project named `WellnessLab`.
4. Open **Project settings** and configure the GitHub connection/service connection using the available GitHub authorization flow.
5. Authorize access to `kachwalUttamsharma/Health-Check-Notes`.
6. Create a pipeline and select the GitHub repository.
7. Choose the existing YAML file from the repository, or add `azure-pipelines.yml` at the repository root.

The Azure DevOps GitHub connection may require an administrator to authorize the GitHub app or service connection, depending on organization policy.

## 7. Azure Pipelines YAML

Create this file at the repository root:

`azure-pipelines.yml`

```yaml
trigger:
  branches:
    include:
      - staging
      - master

pr:
  branches:
    include:
      - staging
      - master

pool:
  vmImage: ubuntu-latest

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '22.x'
    displayName: 'Use Node.js'

  - script: npm ci
    displayName: 'Install dependencies'

  - script: npm run lint
    displayName: 'Run lint'

  - script: npm run build
    displayName: 'Build React application'

  - task: PublishBuildArtifacts@1
    inputs:
      PathtoPublish: 'dist'
      ArtifactName: 'wellnesslab-dist'
      publishLocation: 'Container'
    displayName: 'Publish production build'
```

Notes:

- Confirm the Node.js version against the version supported by your installed Vite release and local development environment. Change `22.x` if necessary.
- `npm ci` expects a committed lockfile such as `package-lock.json`.
- This pipeline validates and publishes the build artifact. It does **not** deploy to Azure Static Web Apps yet.
- Configure deployment as a separate stage/job or pipeline after the CI pipeline is working.

## 8. Deploy to Azure Static Web Apps

For a pipeline-based deployment, add a deployment step after the build. Store the Static Web Apps deployment token as a secret pipeline variable named:

`AZURE_STATIC_WEB_APPS_API_TOKEN`

A commonly used Azure Pipelines deployment task is:

```yaml
  - task: AzureStaticWebApp@0
    inputs:
      app_location: '/'
      output_location: 'dist'
      skip_app_build: true
      azure_static_web_apps_api_token: '$(AZURE_STATIC_WEB_APPS_API_TOKEN)'
    displayName: 'Deploy to Azure Static Web Apps'
```

Important:

- The task must be available to your Azure DevOps organization. If it is not available, install/authorize the corresponding Azure Static Web Apps task/extension or use the deployment mechanism documented for your Azure resource.
- The token must be stored as a secret variable or in a secure variable group.
- Do not put the token directly in YAML or commit it to Git.
- The example is a deployment step, not a complete multi-environment release strategy. Configure staging and production resources/tokens separately if you want separate environments.

### Azure environment mapping

A sensible mapping is:

| Git branch | Azure target |
|---|---|
| `staging` | Staging Static Web App |
| `master` | Production Static Web App |

Use separate secret tokens, for example:

- `AZURE_STAGING_STATIC_WEB_APPS_TOKEN`
- `AZURE_PRODUCTION_STATIC_WEB_APPS_TOKEN`

Use branch-specific deployment stages or separate pipelines so that a staging build cannot accidentally deploy to production.

## 9. React Router SPA fallback on Azure

Because this application uses React Router, a user may directly open a route such as:

`https://your-site.example/calculators/bmi`

The hosting platform must serve `index.html` for client-side routes.

For Azure Static Web Apps, add this file:

`public/staticwebapp.config.json`

```json
{
  "navigationFallback": {
    "rewrite": "/index.html",
    "exclude": [
      "/assets/*",
      "/*.{css,js,png,jpg,jpeg,svg,ico,json}"
    ]
  }
}
```

Vite copies files from `public/` into the root of `dist/` during build.

Review the fallback exclusions if you add more static file types or routes.

---

# Part B — AWS deployment

## 10. AWS deployment options

AWS offers more than one way to build and deploy a static React application.

### Option 1: AWS Amplify Hosting — recommended starting point

Amplify Hosting provides managed Git-based builds and deployments.

```text
GitHub repository
       |
       | Connect repository and branch
       v
AWS Amplify Hosting
       |
       +--> Install dependencies
       |
       +--> Run lint / build
       |
       +--> Publish dist/
       |
       v
Amplify-hosted website
```

Benefits:

- GitHub repository integration.
- Automatic deployments on branch updates.
- Preview deployments for supported branch/PR workflows.
- Managed hosting and CDN delivery.
- Less infrastructure configuration.

### Option 2: AWS CodePipeline + CodeBuild + S3 + CloudFront

This option provides more control over the CI/CD infrastructure.

```text
GitHub
  |
  v
AWS CodePipeline
  |
  v
AWS CodeBuild
  |
  +--> npm ci
  +--> npm run lint
  +--> npm run build
  |
  v
Build artifact: dist/
  |
  v
Amazon S3 bucket
  |
  v
CloudFront distribution
  |
  v
Public application URL
```

This architecture is useful when you want to learn and control individual AWS DevOps services. It requires more setup, permissions, and maintenance than Amplify.

---

## 11. AWS Amplify Hosting setup

1. Sign in to the [AWS Management Console](https://console.aws.amazon.com/).
2. Open **AWS Amplify**.
3. Choose **Create new app** / **Deploy an app**.
4. Select GitHub as the source provider.
5. Authorize AWS Amplify to access your GitHub account/repository.
6. Select `kachwalUttamsharma/Health-Check-Notes`.
7. Select the branch to deploy, initially `staging` for a staging environment or `master` for production.
8. Review the build settings.
9. Save and deploy.

Amplify will connect to GitHub and run the build whenever the configured branch receives changes.

### Amplify build configuration

Create `amplify.yml` at the repository root:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run lint
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

Notes:

- Commit `package-lock.json` so `npm ci` can install deterministic dependencies.
- Amplify uses `dist` as the output directory for Vite.
- The build configuration above runs lint and build in the build phase.
- For separate staging and production environments, connect the respective branches and configure the appropriate Amplify branches/environments.

### React Router fallback on Amplify

Configure a rewrite so application routes are served by `index.html`.

In the Amplify app console, open **Hosting → Rewrites and redirects** and add a rewrite rule equivalent to:

| Source address | Target address | Type |
|---|---|---|
| `/<*>` | `/index.html` | `200 (Rewrite)` |

Check the current Amplify console rule syntax before saving. Make sure asset files are still served normally and that the rewrite does not override required API routes if APIs are added later.

### Amplify branch mapping

| Git branch | Amplify branch/environment |
|---|---|
| `staging` | Staging |
| `master` | Production |

Amplify can create branch deployments. Review its pull request preview settings if you want isolated preview URLs for PRs.

---

## 12. AWS CodePipeline + CodeBuild + S3 + CloudFront

Choose this architecture if you want a more explicit AWS DevOps pipeline.

### AWS resources

You will need:

1. An AWS account.
2. An S3 bucket configured for private origin access.
3. A CloudFront distribution with the S3 bucket as its origin.
4. An AWS CodeBuild project.
5. An AWS CodePipeline pipeline.
6. A GitHub connection through AWS CodeConnections (formerly CodeStar Connections).
7. IAM roles and policies with least-privilege access.

Do not make the S3 bucket public simply to host the website. Prefer a private bucket with CloudFront Origin Access Control (OAC).

### CodeBuild build specification

Create `buildspec.yml` at the repository root:

```yaml
version: 0.2

phases:
  install:
    runtime-versions:
      nodejs: 22
    commands:
      - npm ci

  pre_build:
    commands:
      - npm run lint

  build:
    commands:
      - npm run build

artifacts:
  base-directory: dist
  files:
    - '**/*'
```

Confirm the selected CodeBuild image supports the specified Node.js runtime. If not, select a compatible managed image or use a custom build image.

### Pipeline stages

Configure CodePipeline with these stages:

**Source**
- Provider: GitHub via AWS CodeConnections.
- Repository: `kachwalUttamsharma/Health-Check-Notes`.
- Branch: `master` for production or `staging` for staging.

**Build**
- Provider: AWS CodeBuild.
- Build specification: `buildspec.yml`.
- Output: static files generated from `dist/`.

**Deploy**
- Provider: Amazon S3.
- Target: the appropriate environment bucket.
- Enable deployment artifact extraction.

**Cache invalidation**
- After successful S3 deployment, invalidate CloudFront paths such as `/*` so visitors receive the latest application files.
- This can be performed by a separate CodeBuild action using AWS CLI and a narrowly scoped IAM role, or by an approved deployment automation step.

### SPA routing with CloudFront

React Router needs a fallback for client-side paths.

Configure CloudFront custom error responses so that the relevant 403/404 responses for application paths return:

- Response page path: `/index.html`
- HTTP response code: `200`

Be careful: a blanket error rewrite can hide genuine missing assets or other errors. Test direct navigation to calculator routes and verify missing static assets still behave sensibly.

### Separate environments

Use separate S3 buckets and CloudFront distributions for staging and production:

| Branch | S3 bucket | CloudFront distribution |
|---|---|---|
| `staging` | Staging bucket | Staging distribution |
| `master` | Production bucket | Production distribution |

Use separate pipelines or branch-specific pipeline configurations. Do not let a staging pipeline deploy to the production bucket.

---

## 13. Environment variables and secrets

The current calculators are client-side and do not require a backend API to run.

If environment variables are added later:

- Vite exposes variables prefixed with `VITE_` to browser code.
- Anything included in the frontend bundle can be inspected by users.
- Never store passwords, private API keys, cloud credentials, or deployment tokens in `VITE_` variables.
- Keep deployment tokens and AWS credentials in the CI/CD platform's secret store.
- Prefer IAM roles and short-lived credentials over long-lived AWS access keys.

Example of a non-secret frontend setting:

```env
VITE_APP_ENV=staging
```

Use separate environment configuration for staging and production if needed.

---

## 14. CI/CD security checklist

- [ ] Protect `staging` and `master` with pull request rules.
- [ ] Require lint and build checks before merging.
- [ ] Keep deployment credentials out of source control.
- [ ] Use secret variables, secure files, or a secret manager.
- [ ] Use least-privilege IAM permissions in AWS.
- [ ] Use separate staging and production deployment targets.
- [ ] Restrict who can approve or run production deployments.
- [ ] Review dependency updates and security alerts.
- [ ] Avoid printing tokens or secrets in pipeline logs.
- [ ] Keep lockfiles committed and use `npm ci` in CI.

---

## 15. Deployment verification checklist

After every deployment:

1. Open the deployed website URL.
2. Confirm the home page loads.
3. Open each calculator from the navigation.
4. Test a calculator calculation.
5. Directly refresh a nested route such as `/calculators/bmi`.
6. Check browser developer tools for failed network requests.
7. Confirm the deployment corresponds to the expected Git commit.
8. Verify that staging and production URLs point to the intended environments.

### Suggested smoke-test cases

| Feature | Test |
|---|---|
| Home | Dashboard loads and all calculator links work |
| BMI | Enter height and weight; confirm a BMI result |
| BMR | Change profile inputs; confirm estimate changes |
| TDEE | Change activity level; confirm estimate changes |
| Protein | Change weight and goal; confirm range changes |
| Calorie deficit | Change maintenance and deficit; confirm target changes |
| Running | Enter distance and duration; confirm pace and speed |
| Routing | Refresh a nested calculator URL directly |
| Responsive UI | Check desktop and mobile widths |

---

## 16. Troubleshooting

### `npm ci` fails

- Confirm `package-lock.json` exists in the repository.
- Run `npm install` locally if dependencies changed, then commit the updated lockfile.
- Confirm the Node.js version used by CI is compatible with the project.

### Lint passes locally but fails in CI

- Check that CI uses the same repository commit.
- Check Node.js and npm versions.
- Run `npm run lint` locally from the repository root.
- Review the exact Oxlint error in the pipeline logs.

### Build succeeds but the deployed page is blank

- Check browser console errors.
- Confirm the hosting output directory is `dist`.
- Confirm the build artifact contains `index.html` and the `assets/` directory.
- Check whether the application is hosted under a subpath and whether Vite's `base` setting needs adjustment.

### Home page works but refreshing `/calculators/bmi` returns 404

- Configure the SPA fallback/rewrite for Azure Static Web Apps, Amplify, or CloudFront.
- Confirm the fallback serves `index.html` for application routes.

### Changes do not appear after deployment

- Confirm the correct branch was deployed.
- Confirm the latest pipeline run succeeded.
- Check the deployed commit SHA.
- Invalidate CDN cache where applicable.
- Hard-refresh the browser or test in a private window.

### GitHub branch cannot be pushed directly

This is expected when branch protection is enabled. Create a feature branch and use a pull request into `staging`, then a pull request from `staging` into `master`.

---

## 17. Recommended learning path

For a practical learning sequence:

1. Run the React application locally.
2. Understand the `npm run lint` and `npm run build` commands.
3. Create a feature branch and raise a GitHub pull request.
4. Confirm CI runs automatically on the pull request.
5. Merge to `staging` and deploy to a staging environment.
6. Test the deployed staging URL.
7. Raise a staging-to-master pull request.
8. Merge to `master` and deploy to production.
9. Review pipeline logs, artifacts, deployment history, and rollback options.

### Which platform should you start with?

- Choose **Azure DevOps + Azure Static Web Apps** if your goal is to learn Azure Pipelines, YAML pipelines, service connections, artifacts, and release stages.
- Choose **AWS Amplify** if your goal is to connect GitHub and get a managed deployment running quickly.
- Choose **AWS CodePipeline + CodeBuild + S3 + CloudFront** if your goal is to understand the individual AWS DevOps building blocks and how they work together.

You do not need to deploy to Azure and AWS simultaneously. Start with one target, make the pipeline reliable, then implement the other as a separate deployment path.

---

## 18. Official documentation

- [GitHub Actions](https://docs.github.com/actions)
- [Azure DevOps Pipelines](https://learn.microsoft.com/azure/devops/pipelines/)
- [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/)
- [Azure Static Web Apps deployment with Azure Pipelines](https://learn.microsoft.com/azure/static-web-apps/build-configuration)
- [AWS Amplify Hosting](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)
- [Amplify build settings](https://docs.aws.amazon.com/amplify/latest/userguide/build-settings.html)
- [AWS CodePipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html)
- [AWS CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html)
- [Amazon S3 static website hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)
- [Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
- [Vite deployment guide](https://vite.dev/guide/static-deploy.html)

---

## Final note

This README describes the deployment architecture and setup process. Creating the Azure/AWS resources, authorizing GitHub connections, configuring secrets, and enabling production deployment must still be completed in the relevant cloud accounts. Do not commit deployment credentials or assume a cloud deployment is active until a successful pipeline run and live URL have been verified.
