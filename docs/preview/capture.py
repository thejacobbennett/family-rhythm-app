"""Capture the current Family Rhythms UI using fictional household data and the real app header photos."""
from pathlib import Path
from datetime import datetime, timedelta, timezone
from urllib.parse import urlparse
import re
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
ORIGIN = "https://family-rhythms-example.invalid/"
PHOTO_POOL = set(re.findall(r'"([A-Za-z0-9_-]{11})"',source[source.index("const photoPools="):source.index("function centralDayNumber")]))
PHOTO_CACHE = {}

def fixed_time(hour):
    return datetime(2026, 12, 23, hour, 0, tzinfo=timezone(timedelta(hours=-6)))

def handle_route(route):
    url = route.request.url
    if url == ORIGIN:
        route.fulfill(status=200, content_type="text/html; charset=utf-8", body=source)
        return
    parsed = urlparse(url)
    match = re.fullmatch(r"/photos/([A-Za-z0-9_-]{11})/download", parsed.path)
    if parsed.scheme == 'https' and parsed.netloc == 'unsplash.com' and match and match.group(1) in PHOTO_POOL:
        # Only public photos already referenced in the actual app are fetched.
        try:
            if url not in PHOTO_CACHE:
                response = route.fetch(timeout=25000, max_redirects=6, max_retries=1)
                content_type = response.headers.get("content-type", "")
                assert response.ok and content_type.startswith("image/"), (response.status, content_type, url)
                body = response.body()
                assert len(body) > 5000
                PHOTO_CACHE[url] = (body, content_type)
                print("Downloaded real header:", match.group(1), len(body), content_type, flush=True)
            body, content_type = PHOTO_CACHE[url]
            route.fulfill(status=200, content_type=content_type, body=body)
        except Exception as error:
            print("Header fetch failed:", url, error, flush=True)
            route.abort()
        return
    route.abort()

def wait_header(page):
    page.wait_for_function("""() => { const img=document.querySelector('#headerScenery .ambientReal'); return img && img.complete && img.naturalWidth>0 && Number(getComputedStyle(img).opacity)>0.99; }""",timeout=35000)
    photo = page.locator("#headerScenery .ambientReal").get_attribute("src")
    print("Header verified:", photo, flush=True)
    return photo

def make_page(browser, width, height, hour, mobile=False):
    context = browser.new_context(viewport={"width": width, "height": height},device_scale_factor=2,is_mobile=mobile,has_touch=mobile,timezone_id="America/Chicago",reduced_motion="reduce",service_workers="block")
    errors = []
    page = context.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*",handle_route)
    page.clock.set_fixed_time(fixed_time(hour))
    page.goto(ORIGIN)
    page.locator('#nav button[data-tab="Today"]').wait_for(state="visible")
    assert page.locator("#siteTitle").text_content().strip() == "Smith Family Rhythms"
    wait_header(page)
    return context, page, errors

def shot(page, errors, name):
    page.evaluate("window.scrollTo(0, 0)")
    wait_header(page)
    page.wait_for_timeout(200)
    assert not errors, errors
    assert page.locator("#view").is_visible() and not page.locator("#startup").is_visible()
    page.screenshot(path=str(OUTPUT / name),animations="disabled")
    print("Captured",name,flush=True)

def set_hour(page,hour):
    page.clock.set_fixed_time(fixed_time(hour))
    page.evaluate("render()")
    wait_header(page)

def tab(page,name):
    page.locator('#nav button[data-tab="'+name+'"]').click()

with sync_playwright() as p:
    browser = p.chromium.launch()
    context,page,errors = make_page(browser,820,1140,9)
    shot(page,errors,"home.png")
    context.close()
    context,page,errors = make_page(browser,390,1000,12,True)
    assert page.locator('[data-task-note="h11"][data-task-person="Eli"]').text_content() == "Reading and math"
    shot(page,errors,"mobile-today.png")
    # Demonstrate the newly added swipe action in context, without deleting anything.
    page.evaluate("setHabitSwipe(document.querySelector('[data-habit-swipe=h11]'),true)")
    assert page.locator('[data-habit-swipe="h11"] .habitSwipeDelete').get_attribute("aria-hidden") == "false"
    shot(page,errors,"mobile-habit-actions.png")
    page.evaluate("closeHabitSwipes()")
    tab(page,"Progress")
    set_hour(page,17)
    assert page.locator("#pillar-togetherness").is_visible()
    page.locator("#pillar-togetherness summary").click()
    shot(page,errors,"mobile-rhythms.png")
    tab(page,"Calendar")
    set_hour(page,9)
    shot(page,errors,"mobile-calendar.png")
    tab(page,"Meals")
    set_hour(page,18)
    assert page.locator('[data-compact-fold="weekly-dinner"]').is_visible()
    shot(page,errors,"mobile-meals.png")
    page.locator('[data-meal-section="Groceries"]').click()
    set_hour(page,12)
    shot(page,errors,"mobile-groceries.png")
    context.close()
    browser.close()
