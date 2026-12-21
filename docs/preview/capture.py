"""Capture the actual Family Rhythms UI with an entirely fictional, offline household."""
from pathlib import Path
from datetime import datetime, timedelta, timezone
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "docs" / "screenshots"
OUTPUT.mkdir(parents=True, exist_ok=True)
source = (ROOT / "index.html").read_text(encoding="utf-8")
fixture = Path(__file__).with_name("fixture.js").read_text(encoding="utf-8")
client_tag = '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>'
assert source.count(client_tag) == 1 and source.count("boot();") == 1
source = source.replace(client_tag, '<script>window.supabase={createClient:()=>Object.freeze({})};</script>')
source = source.replace("boot();", fixture)
# This page is fulfilled entirely from memory: no production requests or records.
ORIGIN = "https://family-rhythms-example.invalid/"
DEMO_TIME = datetime(2026, 12, 17, 9, 0, tzinfo=timezone(timedelta(hours=-6)))

def make_page(browser, width, height, mobile=False):
    context = browser.new_context(
        viewport={"width": width, "height": height}, device_scale_factor=2,
        is_mobile=mobile, has_touch=mobile, timezone_id="America/Chicago",
        reduced_motion="reduce", service_workers="block")
    errors = []
    page = context.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", lambda route: route.fulfill(
        status=200, content_type="text/html; charset=utf-8", body=source
    ) if route.request.url == ORIGIN else route.abort())
    page.clock.set_fixed_time(DEMO_TIME)
    page.goto(ORIGIN)
    page.locator('#nav button[data-tab="Today"]').wait_for(state="visible")
    assert page.locator("#siteTitle").text_content().strip() == "Smith Family Rhythms", (page.locator("#siteTitle").text_content(), errors)
    assert "Good morning, Alex" in page.locator("#personalGreeting").text_content(), (page.locator("#personalGreeting").text_content(), errors)
    return context, page, errors

def shot(page, errors, name):
    page.evaluate("window.scrollTo(0, 0)")
    page.wait_for_timeout(150)
    assert not errors, errors
    assert page.locator("#view").is_visible()
    assert not page.locator("#startup").is_visible()
    page.screenshot(path=str(OUTPUT / name), animations="disabled")
    print(f"Captured {name}")

with sync_playwright() as p:
    browser = p.chromium.launch()
    context, page, errors = make_page(browser, 820, 1050)
    shot(page, errors, "home.png")
    context.close()
    context, page, errors = make_page(browser, 390, 932, True)
    shot(page, errors, "mobile-today.png")
    page.locator('#nav button[data-tab="Progress"]').click()
    assert page.locator("#pillar-togetherness").is_visible()
    page.locator("#pillar-togetherness summary").click()
    shot(page, errors, "mobile-rhythms.png")
    page.locator('#nav button[data-tab="Calendar"]').click()
    shot(page, errors, "mobile-calendar.png")
    page.locator('#nav button[data-tab="Meals"]').click()
    assert page.locator('[data-compact-fold="weekly-dinner"]').is_visible()
    shot(page, errors, "mobile-meals.png")
    page.locator('[data-meal-section="Groceries"]').click()
    shot(page, errors, "mobile-groceries.png")
    context.close()
    browser.close()
