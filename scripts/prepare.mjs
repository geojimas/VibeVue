import { execFileSync } from 'node:child_process'

try {
  execFileSync('git', ['rev-parse', '--is-inside-work-tree'], { stdio: 'ignore' })
  execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { stdio: 'inherit' })
} catch {
  // Not a git checkout (tarball or Docker install without .git) — nothing to link.
}
