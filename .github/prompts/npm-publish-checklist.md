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
- [ ] If it's the first published version, start at 0.0.1. Otherwise bump correctly.
- [ ] Scripts include at least clean (e.g. `arpadroid-clean`), build, lint (e.g. `arpadroid-lint src`), test, and check:types commands, if missing implement them using the module's package arpadroid-* scripts or similar. Do not create a custom clean script, if arpadroid-clean fails then install the project again.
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

## Audit Execution Notes

Use these notes to avoid repeating investigation paths encountered in earlier audits.

### Tooling and command execution

- If a terminal or tool call is cancelled, retry the smallest command in a fresh terminal or execution subagent. Do not interpret an execution cancellation as a package failure.
- Do not run `npm pack --dry-run --json | node -e ...` or any equivalent pipeline that parses pack output inline. This command has repeatedly stalled in the terminal/tool UI. Run `npm pack --dry-run --json` by itself, then inspect its returned output or a JSON artifact in a separate file-reading step. After one equivalent inspection succeeds, do not rerun the pipeline.
- Never retry a cancelled or stalled pack-inspection pipeline. Switch immediately to direct output inspection, `npm pack --dry-run` text output, or a saved `npm pack --dry-run --json` file, and record the cancellation as a tooling interruption rather than a package failure.
- Before editing, inspect `git diff` and the current files again. Another agent, formatter, or user may have changed `package.json`, the lockfile, scripts, or README while the audit was running.
- Preserve unrelated and staged worktree changes. Record whether the clean/install lifecycle changed or regenerated `package-lock.json`, `dist`, or other tracked artifacts.

### Clean and publish lifecycle

- Keep the standard package clean script (`arpadroid-clean` or the package's established equivalent). Do not replace it with a custom cleanup script.
- `arpadroid-clean` removes `node_modules` and `package-lock.json`. After that command, immediately run `npm install` before invoking any `arpadroid-*` binary. Verify that the lockfile and `node_modules/.bin` were restored.
- A clean command may print an internal `npm audit`/`ENOLOCK` warning while still returning success because its reinstall restored packages. Do not infer success from the clean exit alone; verify the files and then run the next gate independently.
- During `npm publish --dry-run`, a nested npm command may inherit dry-run behavior. If the clean lifecycle removes dependencies, make the required reinstall explicit and, when necessary, use `npm install --dry-run=false` in `prepublishOnly` so the release environment is actually restored before build tools run.
- Do not run build, type, lint, or tests after clean until reinstall has completed. A long sequence of command-not-found errors usually means the lifecycle removed the binaries rather than that every gate is broken.

### Test and lint interpretation

- Record the test runner's own summary, not only the shell exit code. The Arpadroid test wrapper can exit `0` even when Storybook reports failed test files/tests; separately record Jest and Storybook counts.
- A Storybook/browser failure should include the exact story, assertion, browser project, and passed/failed counts. If it is unrelated to the audit or will not be fixed in that pass, state clearly that the package is not fully green rather than calling it publish-ready.
- Record skipped lint plugins or language modes separately. For example, `SonarJS config unavailable` means the lint command did not provide that portion of coverage even if it exited successfully.

### Package allowlists and declarations

- `.npmignore` does not reliably exclude files nested under a directory explicitly included by `package.json.files`. Use the package allowlist itself and inspect the final tarball path list.
- Check `dist/@types` for generated `*.test.d.ts`, `*.stories.d.ts`, story directories, copied JavaScript, or unrelated build configuration. Exclusions may need to be expressed in `files` rather than `.npmignore`.
- A public declaration barrel must not import unpublished build-tool types. For example, `@arpadroid/module/types` cannot be a consumer requirement when `@arpadroid/module` is development-only. Build the declarations, then compile a consumer that does not install the build package.
- Inspect the packed `package.json`, not only the repository manifest. Local references in a dev field should be evaluated separately from runtime, optional, and peer fields; consumer installation must contain no workspace runtime requirement.

### Internal dependency release order

- Before adopting the latest internal dependency, inspect its published registry metadata. A local repository version may already be fixed while the published version still contains a `file:` peer or unpublished package requirement.
- If an upstream release is broken, fix and publish a patch release upstream; do not work around the broken API in the downstream package. During development, validate downstream behavior with an actual packed upstream `.tgz` in an isolated project.
- After the corrected upstream package is published, regenerate the downstream lockfile with `npm install`, then rerun `npm ci` from the registry-only lock. A smoke test against a local tarball is not a substitute for this final registry resolution check.
- If the required internal release is not yet available, stop and record the exact release-order blocker. Do not mark consumer installation as passing.

### Documentation and consumer proof

- Treat README work as a contract audit, not prose expansion. Derive exports, custom-element tags, config subpaths, lifecycle hooks, CSS/assets, peers, side effects, and runtime requirements from source and packed output.
- Replace stale catalog claims with a verified description of the package's core model. Recheck table-of-contents anchors and every local link, and ensure linked files are actually shipped.
- Exercise the exact quick-start code in a new temporary consumer project. Import the root and each documented subpath, compile TypeScript assertions, and inspect the installed dependency tree.

## Audit History

- During the `@arpadroid/i18n` audit on 2026-12-23, two final pack-inspection pipelines were cancelled by the terminal/tool UI. Equivalent package inspection had already succeeded, so those cancellations were recorded as tooling interruptions rather than package failures.
- During the `@arpadroid/ui` audit on 2026-12-23, published `@arpadroid/i18n@1.0.4` contained a local `@arpadroid/module` dependency, while `1.0.5` corrected it. The downstream audit therefore included an upstream patch release before completing registry-only `npm ci` and consumer installation.