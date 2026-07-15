#!/usr/bin/env bash
set -euo pipefail

PORT="${STOREFRONT_BROWSER_PORT:-4173}"
BASE_URL="http://127.0.0.1:${PORT}"
SESSION="storefront-browser-test"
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

bun run dev -- --host 127.0.0.1 --port "$PORT" >"$SERVER_LOG" 2>&1 &
SERVER_PID=$!

for _ in {1..30}; do
	if curl --silent --fail "$BASE_URL/" >/dev/null; then
		break
	fi
	sleep 1
done

if ! curl --silent --fail "$BASE_URL/" >/dev/null; then
	cat "$SERVER_LOG" >&2
	exit 1
fi

browser open "$BASE_URL/"
browser set viewport 1440 1000
browser wait --load networkidle
browser snapshot -i >/dev/null

hero_before="$(browser_eval "document.querySelector('h1')?.textContent")"
browser find role button click --name "Next slide"
browser wait 300
hero_after="$(browser_eval "document.querySelector('h1')?.textContent")"
if [[ "$hero_before" == "$hero_after" ]]; then
	echo "FAIL: hero next control did not change slide" >&2
	exit 1
fi
browser find role button click --name "Previous slide"
browser wait 300
assert_equals "$hero_before" "$(browser_eval "document.querySelector('h1')?.textContent")" "hero previous control did not restore slide"

browser_eval "document.querySelector('nav[aria-label=\"Start with what you need\"] a')?.focus(); document.activeElement?.getAttribute('href') === '/collections/travel'" >/dev/null
assert_equals "true" "$(browser_eval "document.activeElement?.getAttribute('href') === '/collections/travel'")" "category link is not keyboard reachable"

browser set viewport 390 844
browser reload
browser wait --load networkidle
browser snapshot -i >/dev/null

browser find role button click --name "Next products"
browser wait 300
assert_equals "true" "$(browser_eval "document.querySelector('[aria-label=\"Made for the way you move\"] [class*=\"overflow-x-auto\"]')?.scrollLeft > 0")" "product rail next control did not scroll"

browser find first 'input[type="email"]' fill "invalid"
browser find role button click --name "Join the list"
browser wait --text "Enter a valid email address."
browser find first 'input[type="email"]' fill "test@example.com"
browser find role button click --name "Join the list"
browser wait --text "You are on the list."

browser find role button click --name "Search"
browser wait --text "Search storefront"
browser_eval "document.querySelector('[role=\"dialog\"] input')?.focus(); document.activeElement?.getAttribute('aria-label') === 'Search products and brands'" >/dev/null
assert_equals "true" "$(browser_eval "document.activeElement?.getAttribute('aria-label') === 'Search products and brands'")" "mobile search control did not focus search field"

browser errors

echo "Storefront browser checks passed"
