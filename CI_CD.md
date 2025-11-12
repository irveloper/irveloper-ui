# CI/CD Documentation

Complete CI/CD setup for the design system following industry best practices.

## GitHub Actions Workflows

### 1. CI Workflow (`.github/workflows/ci.yml`)

Runs on every push and pull request to `main` and `develop` branches.

**Jobs:**
- **Lint** - ESLint with zero warnings policy
- **Type Check** - TypeScript strict mode validation
- **Test** - Unit tests with coverage upload to Codecov
- **Build** - Production build verification
- **Storybook** - Component documentation build
- **All Checks** - Final gate ensuring all jobs passed

**Artifacts:**
- Build output (retained 7 days)
- Storybook static site (retained 7 days)

### 2. Chromatic Workflow (`.github/workflows/chromatic.yml`)

Visual regression testing for UI components.

**Triggers:**
- Push to `main` or `develop`
- Pull requests to `main`

**Features:**
- Fetches full git history for accurate diffing
- Auto-accepts changes on `main` branch
- Exits with zero on changes (non-blocking)

**Setup Required:**
1. Sign up at [Chromatic.com](https://www.chromatic.com/)
2. Create project token
3. Add `CHROMATIC_PROJECT_TOKEN` to GitHub Secrets

### 3. Release Workflow (`.github/workflows/release.yml`)

Automated releases when version tags are pushed.

**Triggers:**
- Git tags matching `v*` (e.g., `v1.0.0`, `v2.1.3`)

**Process:**
1. Builds design tokens
2. Creates production build
3. Builds Storybook
4. Creates GitHub Release with auto-generated notes
5. (Optional) Publishes to npm

**Creating a Release:**
```bash
# Update version in package.json
npm version patch  # or minor, major

# Push tag
git push --tags
```

### 4. Deploy Storybook (`.github/workflows/deploy-storybook.yml`)

Deploys Storybook to GitHub Pages.

**Triggers:**
- Push to `main`
- Manual workflow dispatch

**Setup Required:**
1. Go to repository Settings > Pages
2. Set Source to "GitHub Actions"
3. Wait for deployment

**Result:**
- Storybook accessible at `https://[username].github.io/[repo]/`

## Local Quality Checks

### Pre-commit Hooks (Husky)

Automatically runs before each commit:

```bash
# .husky/pre-commit
npx lint-staged
```

**What it does:**
- Runs ESLint on staged `.ts` and `.tsx` files
- Runs Prettier on staged files
- Only checks files being committed (fast!)

### Pre-push Hooks

Runs before pushing to remote:

```bash
# .husky/pre-push
npm run typecheck
npm run test -- --run
```

**What it does:**
- Type checks entire codebase
- Runs full test suite
- Prevents broken code from being pushed

### Lint-Staged Configuration

Defined in `package.json`:

```json
{
  "lint-staged": {
    "*.{ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,css,md}": [
      "prettier --write"
    ]
  }
}
```

## Scripts

### Quality Assurance

```bash
# Lint code
npm run lint              # Check for issues
npm run lint:fix          # Auto-fix issues

# Format code
npm run format            # Format all files
npm run format:check      # Check formatting

# Type check
npm run typecheck         # Validate TypeScript

# Run all checks
npm run validate          # Lint + Format + Type + Test
```

### Testing

```bash
npm test                  # Watch mode
npm run test:ui           # Interactive UI
npm run test:coverage     # With coverage
```

### Build

```bash
npm run build:tokens      # Build design tokens
npm run build             # Production build
npm run build-storybook   # Build Storybook
```

## Code Quality Standards

### ESLint Rules

Key rules enforced:
- ✅ No `any` types (`@typescript-eslint/no-explicit-any: error`)
- ✅ No unused variables (with `_` prefix exception)
- ✅ No console logs (warn, error allowed)
- ✅ React hooks rules
- ✅ JSX accessibility rules
- ✅ Prettier integration

### Prettier Configuration

```json
{
  "semi": false,
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

### TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

## Branch Strategy

### Protected Branches

Recommended protection rules for `main`:

1. **Require pull request reviews** (1 approval minimum)
2. **Require status checks to pass**:
   - Lint
   - Type Check
   - Test
   - Build
   - Storybook
3. **Require branches to be up to date**
4. **Require linear history** (optional)
5. **Include administrators** (recommended)

### Branch Naming

Follow conventional naming:

```
feature/component-name
fix/issue-description
refactor/module-name
docs/update-readme
chore/update-dependencies
```

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add Toast component
fix: correct Button hover state
docs: update README with examples
test: add Input component tests
refactor: simplify Card composition
style: format all files
chore: update dependencies
perf: optimize component rendering
ci: add coverage reporting
```

**Benefits:**
- Semantic versioning automation
- Auto-generated changelogs
- Better git history

## Publishing to npm

### Setup

1. Create npm account
2. Generate access token: [npmjs.com/settings/tokens](https://www.npmjs.com/settings/~/tokens)
3. Add `NPM_TOKEN` to GitHub Secrets

### Manual Publish

```bash
# 1. Update version
npm version patch  # or minor, major

# 2. Build everything
npm run build:tokens
npm run build

# 3. Test the package
npm pack
tar -xvzf ground-transportation-ds-1.0.0.tgz
cd package

# 4. Publish
npm publish
```

### Automated Publish

Uncomment in `.github/workflows/release.yml`:

```yaml
- name: Publish to npm
  run: npm publish
  env:
    NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

Then create a release tag:

```bash
npm version patch
git push --tags
```

## Codecov Integration

### Setup

1. Sign up at [codecov.io](https://codecov.io/)
2. Add repository
3. (Optional) Add `CODECOV_TOKEN` to GitHub Secrets
4. Coverage uploaded automatically by CI

### Viewing Coverage

- Visit `https://codecov.io/gh/[username]/[repo]`
- Coverage badge available in settings

## Monitoring & Badges

### Status Badges

Add to README.md:

```markdown
![CI](https://github.com/[user]/[repo]/workflows/CI/badge.svg)
![Chromatic](https://github.com/[user]/[repo]/workflows/Chromatic/badge.svg)
[![codecov](https://codecov.io/gh/[user]/[repo]/branch/main/graph/badge.svg)](https://codecov.io/gh/[user]/[repo])
```

### Chromatic Badge

From Chromatic project settings:

```markdown
[![Chromatic](https://www.chromatic.com/badge?appId=YOUR_APP_ID)](https://www.chromatic.com/)
```

## Troubleshooting

### CI Failing

```bash
# Run full validation locally
npm run validate

# Check specific job
npm run lint
npm run typecheck
npm test -- --run
npm run build
```

### Husky Not Working

```bash
# Reinstall hooks
rm -rf .husky
npx husky install
chmod +x .husky/pre-commit
chmod +x .husky/pre-push
```

### Lint-Staged Issues

```bash
# Clear cache
rm -rf node_modules/.cache

# Reinstall
npm ci

# Test manually
npx lint-staged
```

### GitHub Actions Debugging

Add debug step:

```yaml
- name: Debug
  run: |
    node --version
    npm --version
    ls -la
    cat package.json
```

Enable debug logging:
- Repository Settings > Secrets
- Add `ACTIONS_STEP_DEBUG` = `true`

## Performance Optimization

### Caching

All workflows use npm cache:

```yaml
- uses: actions/setup-node@v4
  with:
    cache: 'npm'
```

### Parallelization

Jobs run in parallel when possible:
- Lint, TypeCheck, Test, Build run simultaneously
- Reduces total CI time

### Selective Runs

Consider adding path filters:

```yaml
on:
  push:
    paths:
      - 'src/**'
      - 'package.json'
      - '.github/workflows/**'
```

## Best Practices

1. **Keep CI fast** - Current target: < 5 minutes
2. **Fail fast** - Lint and typecheck before slow tests
3. **Cache aggressively** - npm, build artifacts
4. **Test locally first** - Use `npm run validate`
5. **Monitor costs** - GitHub Actions has limits
6. **Update dependencies** - Regular Dependabot PRs
7. **Review security** - Enable security scanning

## Security

### Secrets Management

Never commit:
- API tokens
- Private keys
- Credentials

Use GitHub Secrets for:
- `CHROMATIC_PROJECT_TOKEN`
- `NPM_TOKEN`
- `CODECOV_TOKEN`

### Dependency Scanning

Enable:
- Dependabot alerts
- Dependabot security updates
- Code scanning

## Next Steps

1. ✅ Set up repository
2. ✅ Enable GitHub Actions
3. ⬜ Configure branch protection
4. ⬜ Set up Chromatic
5. ⬜ Enable Codecov
6. ⬜ Configure npm publishing
7. ⬜ Add status badges
8. ⬜ Enable Dependabot

## Resources

- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Chromatic Docs](https://www.chromatic.com/docs/)
- [Codecov Docs](https://docs.codecov.com/)
- [npm Publishing](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

**Your design system is now production-ready with world-class CI/CD! 🚀**
