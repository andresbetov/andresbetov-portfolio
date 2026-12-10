# Deployment recovery

GitHub Actions runs `verify` on pull requests and pushes to `develop` and `main`.
A successful push to `develop` deploys the development Worker. A successful push
to `main` deploys the production Worker. The workflow skips the initial push
that creates `main`.

## Recovery

- If a promotion pull request is blocked by a missing or failed development
  deployment, rerun the failed `deploy-development` job for the pull request head
  SHA. Do not push to `develop` while that pull request is open.
- After a promotion, sync `main` back into `develop` before the next promotion.
  Open a pull request from `main` to `develop` and merge it with a **merge
  commit**, not a squash, so the squash commit on `main` becomes an ancestor of
  `develop`. The `develop` ruleset allows both merge and squash for this reason.
  If the pull request has no file changes, add an empty commit on a branch based
  on `main` and merge that instead. The promotion pull request's **Update branch**
  action may be unavailable because `develop` is protected.
- To roll back, use Cloudflare's Deployments page or run
  `npx wrangler rollback <version-id> --env production`. Omit
  `--env production` to roll back the development Worker.
