import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about-us",
  "/pay-head",
  "/sportsbook-solutions",
  "/casino-solutions",
  "/horse-racing",
  "/resources",
  "/frequently-asked-questions",
  "/demo",
  "/contact-us",
  "/get-started",
  "/terms-use",
  "/privacy-policy",
  "/responsible-gambling",
];

const modes = ["dark", "light"];
const viewports = {
  desktop: { width: 1440, height: 1000 },
  mobile: { width: 390, height: 844 },
};

for (const [device, viewport] of Object.entries(viewports)) {
  for (const mode of modes) {
    test.describe(`${device} ${mode}`, () => {
      test.use({ viewport });

      for (const route of routes) {
        test(route, async ({ page }) => {
          await page.addInitScript((theme) => {
            localStorage.setItem("ppha-theme", theme);
            document.documentElement.dataset.theme = theme;
          }, mode);

          await page.goto(route, { waitUntil: "networkidle" });
          if (route === "/") {
            await page.addStyleTag({
              content: `
                .hero-slider .carousel-item {
                  display: none !important;
                  opacity: 0 !important;
                }
                .hero-slider .carousel-item:first-of-type {
                  display: block !important;
                  opacity: 1 !important;
                }
              `,
            });
          }
          await page.locator("body").evaluate((body) => body.classList.add("visual-test"));
          await page.waitForTimeout(350);

          await expect(page).toHaveScreenshot(
            `${device}-${mode}-${route === "/" ? "home" : route.slice(1)}.png`,
            {
              animations: "disabled",
              fullPage: true,
              maxDiffPixelRatio: 0.01,
            },
          );
        });
      }
    });
  }
}
