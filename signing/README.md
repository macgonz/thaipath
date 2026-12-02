# App signing key

`release.jks.enc` is the Android release signing key, encrypted. It is created automatically by the first
GitHub build after you add the `RELEASE_PASSWORD` secret, from that password, and committed here.
Only that password can open it, so the file is safe in a public repository.

Keep the password in a password manager. Without it, new versions can't be signed with the same key,
and phones (and the Play Store) won't accept them as updates.

`debug.keystore` is the old public test key. Builds use it only until `RELEASE_PASSWORD` is added, so updates
keep installing over the current app. Once the release key exists it is no longer used and can be deleted.
