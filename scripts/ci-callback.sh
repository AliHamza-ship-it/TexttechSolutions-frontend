#!/usr/bin/env bash
# Tells the backend how the AI run is going, so the ClickUp ticket changes status.
# Never fails the workflow: a backend that is asleep must not turn a good pull request red.
#
# Needs: TASK_ID, STAGE (pr_opened | failed | no_change), optional PR_URL and MESSAGE,
#        BACKEND_URL (GitHub variable) and BACKEND_CALLBACK_SECRET (GitHub secret).
# Run it as `bash scripts/ci-callback.sh` so it works even if the file is not marked executable.
set -uo pipefail

if [ -z "${BACKEND_URL:-}" ] || [ -z "${BACKEND_CALLBACK_SECRET:-}" ]; then
  echo "::warning::BACKEND_URL (variable) or BACKEND_CALLBACK_SECRET (secret) is not set, so the ClickUp ticket was not updated."
  exit 0
fi
case "${TASK_ID:-}" in
  '' | *[!A-Za-z0-9]*)
    echo "::warning::Task id is missing or malformed, so the ClickUp ticket was not updated."
    exit 0
    ;;
esac

payload=$(jq -n \
  --arg task_id "$TASK_ID" \
  --arg stage "${STAGE:?STAGE is required}" \
  --arg pr_url "${PR_URL:-}" \
  --arg message "${MESSAGE:-}" \
  '{task_id: $task_id, stage: $stage, pr_url: $pr_url, message: $message}')

url="${BACKEND_URL%/}/api/v1/integrations/clickup/ci-callback"
out=$(mktemp)
code=$(curl -sS -o "$out" -w '%{http_code}' -m 30 --retry 2 --retry-delay 3 \
  -X POST "$url" \
  -H 'Content-Type: application/json' \
  -H "X-Callback-Secret: ${BACKEND_CALLBACK_SECRET}" \
  --data "$payload") || code=000

if [ "$code" = "200" ]; then
  echo "ClickUp ticket updated (stage: $STAGE)."
else
  echo "::warning::Backend callback returned HTTP $code: $(head -c 200 "$out" 2>/dev/null). Check the BACKEND_URL variable and that BACKEND_CALLBACK_SECRET equals CI_CALLBACK_SECRET on the backend."
fi
exit 0
