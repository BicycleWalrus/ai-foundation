# Pushing ai-project to a new GitHub repository

A step-by-step procedure for creating a new GitHub repository from this
directory and pushing to it from the command line.

## Environment notes

Three facts about this machine shape the steps below:

- **`gh` (GitHub CLI) is not installed**, so the repository itself is created
  in the browser. There is no way to create a GitHub repository from the
  command line without it.
- **SSH to GitHub does not work.** `~/.ssh/config` pins
  `IdentityFile ~/.ssh/id_rsa_github` with `IdentitiesOnly yes`, but that file
  does not exist — the key present is `~/.ssh/id_rsa`, a different name.
  Authentication fails with `Permission denied (publickey)`. HTTPS works, so
  this procedure uses HTTPS. See "If you'd rather use SSH" at the end.
- **`user.name` and `user.email` are unset.** `git commit` refuses to run until
  they are configured.

---

## Step 1 — Set your git identity

Required; the commit fails without it. Run once:

```bash
git config --global user.name "Your Name"
git config --global user.email "tpatricksc@gmail.com"
```

To keep your email out of public commit metadata, use your GitHub noreply
address instead — copy it from **Settings → Emails → "Keep my email addresses
private"**, in the form `12345678+username@users.noreply.github.com`.

## Step 2 — Rename the branch to `main`

The current branch is `master`; GitHub defaults to `main`. Free to fix now,
annoying later:

```bash
cd /home/student/ai-project
git branch -m main
git config --global init.defaultBranch main   # optional, for future repos
```

## Step 3 — Make the initial commit

```bash
cd /home/student/ai-project
git add -A
git status
git commit -m "Initial commit: Event API"
```

Before committing, confirm `git status` lists only:

- the markdown docs — `README.md`, `REQUIREMENTS.md`, `USER_STORIES.md`,
  `ACCEPTANCE_CRITERIA.md`, `TODO.md`, `CLAUDE.md`, and this
  `git-instructions.md`
- `server.js`, `src/`, `public/`, `test/`
- `package.json`, `package-lock.json`, `.gitignore`

and that **`node_modules/` and `data/` do not appear** — `.gitignore` excludes
both, along with the machine-local `.claude/settings.local.json`.

## Step 4 — Create the empty repository on GitHub

Go to <https://github.com/new> and set:

- **Repository name:** `ai-project` (or your choice)
- **Visibility:** your call — private is reversible, public is not
- **Do not** tick "Add a README", "Add .gitignore", or "Choose a license"

> Leaving the repository completely empty matters. If GitHub creates any file,
> the remote holds a commit yours does not descend from, and Step 6 is rejected
> with `! [rejected] main -> main (fetch first)`. Recovering means
> `git pull --allow-unrelated-histories` and a merge you do not need. An empty
> repository makes the first push clean.

## Step 5 — Add the remote

Replace `USERNAME` and `REPO` with your own:

```bash
cd /home/student/ai-project
git remote add origin https://github.com/USERNAME/REPO.git
git remote -v
```

Wrong URL? Use `git remote set-url origin <correct-url>`, or
`git remote remove origin` and add it again.

## Step 6 — Push

```bash
git push -u origin main
```

You will be prompted for credentials:

- **Username:** your GitHub username
- **Password:** a **Personal Access Token — not your account password.**
  GitHub disabled password authentication for git in 2021.

Create one at **Settings → Developer settings → Personal access tokens**:

- *Fine-grained* (preferred): select only this repository, and grant
  **Repository permissions → Contents: Read and write**
- *Classic*: tick the **`repo`** scope

Copy the token immediately — it is shown only once. The `-u` flag sets upstream
tracking, so later pushes are just `git push`.

## Step 7 — Verify

```bash
git remote show origin
git log --oneline -1
```

Then reload the repository page in your browser and confirm `node_modules/`
and `data/` are absent.

---

## Avoiding the token prompt on every push

Optional. On a shared or student machine, prefer caching over storing:

```bash
git config --global credential.helper 'cache --timeout=3600'   # RAM, 1 hour
```

`credential.helper store` also works, but writes the token **in plaintext** to
`~/.git-credentials`. Avoid it if this machine is not solely yours.

## If you'd rather use SSH

Two ways to fix the broken configuration:

**Point the config at the key you already have** — edit `~/.ssh/config` and
change the `github.com` block's `IdentityFile` to `~/.ssh/id_rsa`, then add
that key's public half (`~/.ssh/id_rsa.pub`) at
**Settings → SSH and GPG keys**.

**Or generate the key the config already expects:**

```bash
ssh-keygen -t ed25519 -f ~/.ssh/id_rsa_github -C "tpatricksc@gmail.com"
cat ~/.ssh/id_rsa_github.pub    # paste into GitHub → Settings → SSH and GPG keys
```

Either way, verify before pushing. A successful result still reports "does not
provide shell access", which is expected:

```bash
ssh -T git@github.com
```

Then use `git@github.com:USERNAME/REPO.git` as the remote URL in Step 5.

---

## Known issues in this working directory

Neither blocks the push:

- A `node server.js` process (pid 17046) has held port 2224 since 14 August
  2026. It makes `test/api.test.js` hang on the restart/persistence test
  (AC-008): the test spawns its own server on 2224, the bind silently fails,
  and the readiness poll gets a 200 from the stale process instead. The other
  14 tests pass. Stop that process to run the full suite.
- `data/events.json` contains a `Persisted` row written by that interrupted
  test run. It is untracked and gitignored, so it will not reach GitHub.
