"""Run against the production preview. Requires Python Playwright and Chromium."""
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173/Wick-n-Ore/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    page = browser.new_page(reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    page.locator("h1").wait_for()
    page.evaluate("document.fonts.ready")
    for width in (320, 390, 768, 1024, 1280, 1366):
        page.set_viewport_size({"width": width, "height": 800})
        assert page.evaluate("document.documentElement.scrollWidth") == width
        if width < 961:
            toggle = page.get_by_role("button", name="Open navigation")
            toggle.press("Enter")
            assert page.locator("nav").is_visible()
            page.keyboard.press("Escape")
            assert not page.locator("nav").is_visible()
            assert toggle.evaluate("(el) => el === document.activeElement")
        assert page.locator("#nav a").first.get_attribute("href").endswith("/wnomenuchoices")
        page.get_by_role("link", name="Reservations").click()
        assert page.locator("#visit").evaluate("(el) => el.getBoundingClientRect().top < innerHeight")
        page.get_by_role("link", name="Back to top").click()
        print("Passed", width)
    assert not errors, errors
    browser.close()
