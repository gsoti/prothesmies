# Repository instructions

## Civil deadline legislation

Always use a dedicated `src/nomothesia-civil-<case-type>.ts` file for each civil case type. Store that case type's citations, statutory text, and highlight excerpts in its dedicated file and import them where needed.

## Release to GitHub

1. Use the version in `package.json` as the starting point. Use a patch bump for fixes, a minor bump for new backward-compatible features, and a major bump for breaking changes.
2. Update `package.json` and `package-lock.json` together with `npm version <version> --no-git-tag-version`. Commit the version bump with the release changes or as a separate release commit.
3. Run `npm test -- --run` and `npm run build` against the version being released. Report any failed checks.
4. Once the release commit is on `main`, confirm that `origin/main` contains the tested commit and that the version tag is unused. Create an annotated tag on that commit. Use the bare version, such as `1.2.0`, as the tag name.

   ```bash
   git tag -a "$release_version" "$release_commit" -m "Release $release_version"
   git push origin "refs/tags/$release_version"
   git ls-remote --exit-code --tags origin "refs/tags/$release_version"
   ```

   Set `release_version` to the new package version and `release_commit` to the tested commit SHA. If the tag already exists, check what it points to before continuing. Keep published tags fixed.

5. If the user asks for a GitHub Release entry, create it from the pushed tag. Set `previous_version` to the previous release tag so the generated notes cover this release.

   ```bash
   gh release create "$release_version" --repo gsoti/prothesmies \
     --verify-tag --generate-notes --notes-start-tag "$previous_version"
   gh release view "$release_version" --repo gsoti/prothesmies
   ```
