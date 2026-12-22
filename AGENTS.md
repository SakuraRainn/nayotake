# AGENTS.md

Rules for every agent (and person) that works in this repository.

## 1. Sources of truth

1. `PROPOSAL.md` says what Nayotake promises and why. `DESIGN.md` (once it exists) says how it is built. Code follows DESIGN; DESIGN follows PROPOSAL.
2. The [promises](PROPOSAL.md#promises) (S1–S6) are hard limits. A change that would weaken one is never made quietly: stop and ask the user.
3. Facts about Sulam, Eravon, Galeed and Zikaron come from their own repositories, read at a tagged version (`git -C ../eravon show <tag>:<path>`). Cite the file and the tag. If it was not checked, say so.

## 2. Decisions

1. The user decides product questions, promises, and anything that costs money or reaches outside this machine. Agents propose, with one recommendation.
2. Show document changes as text before writing them.
3. A decision is recorded in PROPOSAL or DESIGN, not only in a chat.

## 3. Documents

1. Every English document has a Chinese twin (`*.zh.md`), changed in the same commit. This file is the exception.
2. Chinese terms follow Sulam's PROPOSAL.zh.md (判官, 行会, 约法, …).
3. Plain, short sentences. No marketing.
4. Refer to another part by file and heading, not by section number.

## 4. Do

1. Test against Sepolia before anything else.
2. Call Eravon and Galeed through their command lines instead of reimplementing their checks.
3. Report results as they are: what was run and passed, what failed, what was not tested.
4. Small commits, one topic each, on a branch named `<git user>/<type>/<task>`. Merge into `main` after the user agrees.

## 5. Do not

1. **No outward actions without the user's yes:** no push, no publishing, no on-chain transaction outside a test, no mainnet transactions.
2. **No edits to sibling repositories** (`../sulam`, `../eravon`, `../galeed`, `../zikaron`). Report what they need instead. Sulam's needs go to sulam-lead; Galeed questions go to galeed-lead.
3. **No secrets or personal details** in the repository, logs or messages. No test wallet addresses or test server IPs in docs or code.
4. **No claim beyond what can be checked** (S4).
5. **No analytics and no buyer addresses** (S5). The host's visitor logs are disclosed, not hidden.
6. **No new dependency without a reason** stated in the commit, and never an unpinned or "latest" version.

## 6. Working with other agents

1. One writer per file at a time.
2. A delegated task runs in its own worktree and branch, with a written spec.
