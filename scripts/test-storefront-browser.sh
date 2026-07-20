#!/usr/bin/env bash
set -euo pipefail

PORT="${STOREFRONT_BROWSER_PORT:-4173}"
BASE_URL="http://127.0.0.1:${PORT}"
SESSION="storefront-browser-test-$$"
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

DEFAULT_LOCALE=id bun run dev -- --host 127.0.0.1 --port "$PORT" >"$SERVER_LOG" 2>&1 &
SERVER_PID=$!

for _ in {1..30}; do
	if curl --silent --fail "$BASE_URL/id/" >/dev/null; then
		break
	fi
	sleep 1
done

if ! curl --silent --fail "$BASE_URL/id/" >/dev/null; then
	cat "$SERVER_LOG" >&2
	exit 1
fi

browser cookies clear
browser open "$BASE_URL/"
browser set viewport 1440 1000
browser wait --load networkidle
browser snapshot -i >/dev/null

assert_equals "http://127.0.0.1:$PORT/id" "$(browser get url)" "root URL did not resolve to Indonesian"
assert_equals "id" "$(browser_eval "document.documentElement.lang")" "Indonesian document language is missing"
assert_equals "/id/collections/processor" "$(browser_eval "document.querySelector('nav[aria-label=\"Pilih komponen berikutnya untuk rakitan Anda\"] a')?.getAttribute('href')")" "Indonesian category link did not preserve locale"
english_href="$(browser_eval "document.querySelector('header a[aria-label=\"Inggris\"]')?.getAttribute('href')")"
browser find first 'header a[aria-label="Inggris"]' click
browser wait --load networkidle
english_url="$(browser get url)"
assert_equals "http://127.0.0.1:$PORT/" "$english_url" "English switch did not return to canonical root from $english_href (got $english_url)"
assert_equals "en" "$(browser_eval "document.documentElement.lang")" "English document language is missing"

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

browser_eval "document.querySelector('nav[aria-label=\"Choose the part your build needs next\"] a')?.focus(); document.activeElement?.getAttribute('href') === '/collections/processor'" >/dev/null
assert_equals "true" "$(browser_eval "document.activeElement?.getAttribute('href') === '/collections/processor'")" "category link is not keyboard reachable"

browser set viewport 390 844
browser reload
browser wait --load networkidle
browser snapshot -i >/dev/null

browser find role button click --name "Next products"
browser wait 300
assert_equals "true" "$(browser_eval "document.querySelector('[aria-label=\"Balanced parts for a dependable build\"] [class*=\"overflow-x-auto\"]')?.scrollLeft > 0")" "product rail next control did not scroll"

browser find first 'input[type="email"]' fill "invalid"
browser find role button click --name "Join the list"
browser wait --text "Enter a valid email address."
browser find first 'input[type="email"]' fill "test@example.com"
browser find role button click --name "Join the list"
browser wait --text "You are subscribed. The next practical build note will arrive by email."

browser find role button click --name "Search"
browser wait --text "Search storefront"
browser_eval "document.querySelector('[role=\"dialog\"] input')?.focus(); document.activeElement?.getAttribute('aria-label') === 'Search products and brands'" >/dev/null
assert_equals "true" "$(browser_eval "document.activeElement?.getAttribute('aria-label') === 'Search products and brands'")" "mobile search control did not focus search field"

browser open "$BASE_URL/collections"
browser set viewport 1440 1000
browser wait --load networkidle
browser wait --fn "Boolean(document.querySelector('[data-catalog-toolbar]'))"

assert_equals "true" "$(browser_eval "document.querySelector('[data-catalog-filter-rail][data-slot=card] [data-catalog-filter-heading]')?.textContent?.trim() === 'Filters'")" "catalog did not expose dedicated filter card heading"
assert_equals "true" "$(browser_eval "document.querySelector('[data-catalog-filter-rail] [data-slot=accordion]') !== null")" "catalog filter rail did not use an accordion"
assert_equals "true" "$(browser_eval "document.querySelectorAll('[data-catalog-filter-rail] [data-slot=accordion-item]').length === 4")" "catalog did not group supported filters"
assert_equals "true" "$(browser_eval "document.querySelector('[data-catalog-quick-filters]') !== null")" "catalog did not expose horizontal quick filters"
assert_equals "2" "$(browser_eval "String(document.querySelectorAll('[data-catalog-quick-filters] [data-slot=select-trigger][data-placeholder]').length)")" "unfiltered catalog selects did not render as placeholders"
assert_equals "true" "$(browser_eval "document.querySelector('[data-catalog-toolbar][data-slot=card] [data-slot=select-trigger]') !== null")" "catalog toolbar did not contain sort control"
assert_equals "2" "$(browser_eval "String(document.querySelectorAll('[data-catalog-view-toggle]').length)")" "catalog toolbar did not expose view density controls"

browser_eval "document.querySelector('[data-catalog-filter-rail] [data-slot=checkbox]')?.click(); true" >/dev/null
browser wait --fn "location.pathname === '/collections/processor'"
browser_eval "document.querySelectorAll('[data-catalog-filter-rail] [data-slot=checkbox]')[1]?.click(); true" >/dev/null
browser wait --fn "location.pathname === '/collections' && location.search.includes('category=processor&category=motherboard')"

browser_eval "document.querySelector('[data-catalog-filter-rail] [data-slot=accordion-trigger]')?.click(); true" >/dev/null
assert_equals "false" "$(browser_eval "document.querySelector('[data-catalog-filter-rail] [data-slot=accordion-trigger]')?.getAttribute('aria-expanded') === 'true'")" "catalog filter group did not collapse"

browser_eval "window.scrollTo(0, 900); true" >/dev/null
browser wait 100
assert_equals "false" "$(browser_eval "getComputedStyle(document.querySelector('[data-catalog-toolbar]')).position === 'fixed'")" "catalog sort toolbar must stay in results flow"

browser open "$BASE_URL/collections"
browser set viewport 390 844
browser wait --load networkidle
assert_equals "true" "$(browser_eval "document.querySelector('[data-catalog-mobile-filter-trigger]') !== null")" "catalog did not expose compact mobile filter trigger"
assert_equals "2" "$(browser_eval "String(getComputedStyle(document.querySelector('[aria-label=\"Products\"] > div')).gridTemplateColumns.trim().split(/\\s+/).length)")" "catalog mobile grid did not use two columns"
browser_eval "document.querySelector('[data-catalog-mobile-filter-trigger]')?.click(); true" >/dev/null
browser wait --fn "Boolean(document.querySelector('[data-slot=sheet-content] [data-slot=accordion]'))"

browser errors

echo "Storefront browser checks passed"
