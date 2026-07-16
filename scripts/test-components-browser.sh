#!/usr/bin/env bash
set -euo pipefail

PORT="${COMPONENT_BROWSER_PORT:-6006}"
BASE_URL="http://127.0.0.1:${PORT}"
SESSION="component-browser-test-$$"
SERVER_LOG="$(mktemp)"
SERVER_PID=""

cleanup() {
	agent-browser --session "$SESSION" close >/dev/null 2>&1 || true
	if [[ -n "$SERVER_PID" ]]; then
		kill "$SERVER_PID" >/dev/null 2>&1 || true
		wait "$SERVER_PID" 2>/dev/null || true
	fi
	rm -f "$SERVER_LOG"
}
trap cleanup EXIT

browser() {
	agent-browser --session "$SESSION" "$@"
}

browser_eval() {
	browser eval "$1" | sed -e 's/^"//' -e 's/"$//'
}

assert_equals() {
	local expected="$1"
	local actual="$2"
	local message="$3"

	if [[ "$expected" != "$actual" ]]; then
		echo "FAIL: $message" >&2
		exit 1
	fi
}

bun run storybook -- --host 127.0.0.1 >"$SERVER_LOG" 2>&1 &
SERVER_PID=$!

for _ in {1..45}; do
	if curl --silent --fail "$BASE_URL" >/dev/null; then
		break
	fi
	sleep 1
done

if ! curl --silent --fail "$BASE_URL" >/dev/null; then
	cat "$SERVER_LOG" >&2
	exit 1
fi

browser open "$BASE_URL/iframe.html?id=storefront-language-switcher--english-active&viewMode=story"
browser set viewport 1440 1000
browser wait --load networkidle
browser snapshot -i >/dev/null
assert_equals "EN" "$(browser_eval "document.querySelector('a[aria-current=\"page\"]')?.textContent?.trim()")" "English story did not expose active language"
assert_equals "/collections/travel?sort=latest&locale=en#grid" "$(browser_eval "document.querySelector('a[aria-label=\"English\"]')?.getAttribute('href')")" "English switcher link did not retain route state"

browser open "$BASE_URL/iframe.html?id=storefront-language-switcher--indonesian-active&viewMode=story"
browser wait --load networkidle
browser snapshot -i >/dev/null
assert_equals "ID" "$(browser_eval "document.querySelector('a[aria-current=\"page\"]')?.textContent?.trim()")" "Indonesian story did not expose active language"
assert_equals "/id/collections/travel?sort=latest&locale=id#grid" "$(browser_eval "document.querySelector('a[aria-label=\"Indonesian\"]')?.getAttribute('href')")" "Indonesian switcher link did not retain route state"

browser errors

echo "Component browser checks passed"
