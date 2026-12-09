
# Releasing and Deployment

This document contains the maintainer workflow for versioning, releasing, and deploying LexiconMeum frontend.

## Deployment overview

Production deployment is currently handled by GitHub Actions on pushes to `master`.

Workflow file:

- `.github/workflows/deploy.yml`

## Branching model

The current release flow is:

- feature and integration work on `develop`
- release preparation on `release/<version>`
- production deploys from `master`
- `master` is merged back into `develop` after each release

## Versioning

Project version is defined in `package.json` (and mirrored in `package-lock.json`).

`develop` always holds the next release version with a `-SNAPSHOT` suffix, e.g. `0.17.0-SNAPSHOT`. The release branch
strips the suffix, so `master` holds the plain release version, e.g. `0.17.0`.

## Release script

`scripts/release.sh` automates the checklist below. Run it from a clean working tree:

```bash
scripts/release.sh [NEXT_VERSION]
```

The release version is read from `package.json` on `origin/develop`, minus `-SNAPSHOT`. `NEXT_VERSION` is the next
development version as `X.Y.Z`; the script appends `-SNAPSHOT`. If you omit it, the script prompts for it at the bump
step.

The script stops and waits while you merge each PR on GitHub. If you stop it, it prints a command to resume from the
current step, for example:

```bash
scripts/release.sh --from tag 0.18.0
```

Steps are `branch`, `release-pr`, `tag`, `back-merge`, and `bump`. The script requires `gh` (authenticated) and `node`.

## Release checklist

### 1. Sync `develop` and run checks (`branch`)

```bash
git checkout develop
git pull origin develop
npm ci
npm run lint
npx stylelint --config stylelintrc.cjs "src/**/*.css"
npm test -- --run
npm run build
```

### 2. Create the release branch (`branch`)

```bash
git checkout -b release/<version>
npm version <version> --no-git-tag-version
git commit -am "Prepare release <version>"
git push -u origin release/<version>
```

### 3. Open and merge the release PR (`release-pr`)

Open a pull request from:

```
release/<version> -> master
```

The script fills the PR body with GitHub's generated release notes and labels the PR `skip-changelog` so it does not
appear in later notes. Add anything else worth recording:

- testing status
- deployment notes
- known issues, if any

Merging the PR deploys to production.

### 4. Tag the release (`tag`)

After the PR is merged:

```bash
git checkout master
git pull origin master
git tag -a v<version> -m "Release <version>"
git push origin v<version>
gh release create v<version> --title <version> --generate-notes --verify-tag
```

### 5. Merge `master` back into `develop` (`back-merge`)

```bash
git checkout develop
git pull origin develop
git checkout -b chore/back-merge-master-<version>
git merge --no-ff origin/master -m "Merge master into develop after release <version>"
git push -u origin chore/back-merge-master-<version>
```

Open a PR into `develop` labelled `skip-changelog`, and merge it with a **merge commit**, not squash or rebase.
Otherwise `master` and `develop` drift apart.

### 6. Bump `develop` to the next version (`bump`)

```bash
git checkout develop
git pull origin develop
npm version <next-version>-SNAPSHOT --no-git-tag-version
git commit -am "Bump to <next-version>-SNAPSHOT"
git push origin develop
```
