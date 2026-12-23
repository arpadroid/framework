# Publish Checklist

Do not publish, just verify the package is publish-ready from a consumer's point of view.

Record the package name/version, release commit, operating system, Node/npm versions,
and audit date with the checklist results so failures are reproducible. Report whether
generated lockfiles or build artifacts were restored after the audit, and preserve
unrelated worktree changes.

## 1. Documentation

- [ ] README accurately describes the package and its current scope. For the format, follow conventions, links, table of contents, iconography, and style used in the existing readme in the signals project (signals/README.md).
- [ ] Name, version, badges, runtime requirements, and links are correct.
- [ ] Installation and examples are copied from or exercised against the actual package being published.
- [ ] Public exports, subpaths, types, CSS, assets, peer dependencies, module format,
      side-effect behavior, and CLI commands are documented.
- [ ] Every documentation URL and local file link resolves; remove links to API,
      changelog, or documentation files that are not shipped.
- [ ] Examples cover the package root and at least one documented subpath import.
- [ ] Breaking changes and migration steps are clear.
- [ ] CHANGELOG and LICENSE are current and match the release version.

## 2. package.json
- [ ] Scripts include at least clean, build, lint, test, and check:types commands, if missing implement them using the module's package arpadroid-* scripts or similar.
- [ ] Name, version, description, license, repository, homepage, and keywords
      are correct.
- [ ] `exports`, `main`, `types`, CLI, and custom-element entry points exist and
      every declared target resolves on disk after a build.
- [ ] Runtime dependencies, peer dependencies, and dev dependencies are
      classified correctly. Consumer-visible behavior must not rely on dev-only packages.
- [ ] Internal dependencies use publishable version ranges, not `file:../...`, however do not touch the @arpadroid/module dependency for now.
      including dependencies present only in `devDependencies` or `peerDependencies`.
- [ ] Dependency graphs and intentional cycles are documented. A build-tool cycle
      is acceptable only when the build package is dev-only and does not affect runtime installation.
- [ ] `engines.node` and `engines.npm` match the versions actually used for clean
      install, build, tests, and consumer smoke tests.
- [ ] `sideEffects`, `files`, `private`, `publishConfig`, and package access are appropriate.
- [ ] `publishConfig` is set and public.
- [ ] The allowlist or `.npmignore` excludes tests and stale generated test declarations.
- [ ] No private, local-only, or unintentionally exposed package is required.

## 3. Build and Tests

From a clean install, run each command independently and record its exit status:

- [ ] `npm ci`
- [ ] `npm run clean`
- [ ] `npm run build`
- [ ] `npm run check:types`
- [ ] `npm run lint`
- [ ] `npm test`

Then verify:

- [ ] Generated declarations match the runtime API, not merely the checked-in types.
- [ ] Generic and inferred return types preserve useful consumer type information
      where the runtime preserves it.
- [ ] New warnings, failures, and important deprecations are resolved or explicitly
      documented with a follow-up owner.
- [ ] A lint warning caused by unsupported toolchain combinations is not silently
      treated as full lint coverage; record skipped plugins or language modes.
- [ ] `clean` does not invalidate the command running it. A `prepublishOnly` script
      must not delete its own npm binaries or reinstall dependencies unpredictably.
- [ ] `prepublishOnly` runs the required build, type, lint, and test gates against the
      already-installed release environment.
- [ ] Run accessibility and browser checks for UI packages.

## 4. Inspect the Release

Run:

    npm pack --dry-run --json
    npm publish --dry-run

Inspect the file paths, not only the command exit code:

- [ ] Required code, types, declaration maps, manifests, README, LICENSE, CSS, and
      assets are included.
- [ ] Tests, stories, fixtures, caches, secrets, build configuration, local
      configuration, and generated test declarations are excluded.
- [ ] Explicit export targets and files included in `files` point to content that exists
      in the tarball after a clean build.
- [ ] Tarball size and unpacked size are reasonable; compare with the previous release
      when applicable.
- [ ] No `file:` dependency, workspace path, absolute local path, or private registry
      reference remains in packed `package.json` metadata.
- [ ] README examples and exported subpaths exist in the packed package.

## 5. Consumer Smoke Test

Pack the module and install the resulting `.tgz` in a new temporary project without
workspace links or the package repository as the current working directory.

- [ ] Installation completes without workspace dependencies.
- [ ] Main import works in the advertised module format.
- [ ] Every documented subpath import works at runtime.
- [ ] TypeScript declarations resolve in the consumer's module resolution mode.
- [ ] Compile type-level assertions for important inferred or generic return types.
- [ ] A real consumer can reproduce the README quick start exactly.
- [ ] Inspect the installed dependency tree and verify it contains only expected
      runtime dependencies.

## 6. Release

- [ ] Confirm patch, minor, major, or prerelease version.
- [ ] Review dependency security and licensing concerns, including the audit result and
      known exceptions.
- [ ] Ensure CI and `prepublishOnly` enforce the same build, type, lint, and test gates.
- [ ] Verify registry scope, access, 2FA, dist-tag, and provenance.
- [ ] Confirm `npm publish --dry-run` successfully executes all lifecycle scripts and
      that authentication warnings are the only incomplete registry checks.
- [ ] Create the corresponding Git tag and release notes.

## Warn to Not Publish if

- [ ] The package installs differently from the README.
- [ ] The tarball contains secrets, tests, local configuration, or other unintended files.
- [ ] Exported files or declarations are missing or disagree with runtime behavior.
- [ ] Tests, builds, type checks, lint, or lifecycle scripts fail from a clean install.
- [ ] Publishable metadata contains local workspace references in any dependency field.
- [ ] A required internal package is unavailable from the registry for the selected release order.
- [ ] Consumers cannot install or import the packed module, or its declarations do not resolve.


## Prompt notes:
- Fix what can be fixed, if unsure about anything ask questions