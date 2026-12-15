#!/usr/bin/env bash
# Fails if a patch/working-tree change touches anything outside the folders the AI may edit.
# Usage: scripts/check-ai-diff.sh            (checks `git status` of the working tree)
set -euo pipefail

ALLOW_RE='^(src/|public/)'
DENY_RE='^(src/app/api/|src/lib/auth|src/lib/bff|src/app/admin/|src/app/(login|register|verify-email|reset-password|forgot-password|account)/|src/components/ChangeRequestsPanel)'

bad=0
count=0
while IFS= read -r f; do
  [ -z "$f" ] && continue
  case "$f" in .github/ai/request.md|.github/ai/result.md) continue;; esac
  count=$((count+1))
  if ! [[ "$f" =~ $ALLOW_RE ]] || [[ "$f" =~ $DENY_RE ]]; then
    echo "BLOCKED: $f is outside the allowed paths" >&2
    bad=1
  fi
done < <(git status --porcelain --untracked-files=all | sed -E 's/^...//; s/.* -> //')

if [ "$bad" -ne 0 ]; then exit 1; fi
if [ "$count" -eq 0 ]; then echo "NO_CHANGES"; exit 3; fi
echo "OK: $count file(s) changed, all inside allowed paths"
