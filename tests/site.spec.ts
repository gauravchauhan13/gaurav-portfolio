import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../app/data";
for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
  test("layout " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.setViewportSize({ width, height: width < 700 ? 844 : 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of ["/", ...projects.map((p) => "/work/" + p.slug)]) {
      const response = await page.goto(path);
      expect(response?.ok()).toBeTruthy();
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("h1")).toHaveCount(1);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      if (width === 390 || width === 1440) {
        await page.screenshot({
          fullPage: true,
          path:
            "output/playwright/" + width + path.replaceAll("/", "-") + ".png",
        });
        if (width === 390) {
          const result = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze();
          expect
            .soft(
              result.violations.map((v) => [
                v.id,
                v.nodes.map((n) => n.target),
              ]),
            )
            .toEqual([]);
        }
      }
    }
    expect(errors).toEqual([]);
  });
}
test("navigation and motion", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/#work/);
  await page.locator(".gallery a").first().click();
  await expect(page.locator("h1")).toHaveText("RoadGuard AI");
  await page.locator(".next").click();
  await expect(page.locator("h1")).toHaveText("Mail Sentinel");
  await page.getByText("Back to top").click();
  await expect(page).toHaveURL(/#top/);
});

for (const width of [390, 1440]) {
  test("project archive and animated ribbon " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await expect(page.locator(".portrait img")).toHaveAttribute("fetchpriority", "high");
    await expect(page.locator(".portrait img")).not.toHaveAttribute("loading", "lazy");
    await expect(page.locator(".gallery .lane")).toHaveCount(1);
    await expect(page.locator(".gallery img")).toHaveCount(0);
    const band = page.locator(".ribbon");
    await expect(band.locator(".poster")).toHaveCount(projects.length);
    await expect(page.getByRole("button", { name: /Replay/ })).toHaveCount(0);
    const letters = page.locator(".cover h1 span[aria-hidden]");
    await expect
      .poll(() =>
        letters.evaluateAll(
          (nodes) =>
            nodes.filter((el) =>
              el
                .getAnimations()
                .some(
                  (a) =>
                    a.effect?.getTiming().iterations === Infinity &&
                    a.playState === "running",
                ),
            ).length,
        ),
      )
      .toBe(9);
    const positions = () =>
      letters.evaluateAll((nodes) =>
        nodes.map((el) => getComputedStyle(el).transform),
      );
    await page.waitForTimeout(1600);
    const initial = await positions();
    await expect.poll(positions).not.toEqual(initial);
    await page.screenshot({
      path: "output/playwright/floating-" + width + ".png",
    });

    await expect(page.locator(".outline")).toHaveCSS(
      "-webkit-text-stroke-color",
      "rgb(76, 75, 70)",
    );
    await expect(band).toBeVisible();
    const firstCard = band.locator(".poster").first();
    const animationState = () =>
      firstCard.evaluate((el) => el.getAnimations()[0]?.playState ?? "idle");
    await band.evaluate((el) =>
      window.scrollBy({
        top: el.getBoundingClientRect().top - innerHeight + 30,
        behavior: "instant",
      }),
    );
    await expect(band).toBeInViewport();
    await expect(firstCard).toBeHidden();
    expect(await animationState()).toBe("idle");
    const enterRibbon = () => band.evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" }),
    );
    const leaveRibbon = () =>
      page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await enterRibbon();
    await expect.poll(animationState).toBe("running");
    await leaveRibbon();
    await expect.poll(animationState).toBe("paused");
    await expect(letters.first()).toHaveCSS("animation-play-state", "running");
    await enterRibbon();
    await expect.poll(animationState).toBe("running");
    await expect(letters.first()).toHaveCSS("animation-play-state", "paused");
    await band.evaluate((el) =>
      Promise.all(
        Array.from(el.children).flatMap((tile) =>
          tile.getAnimations().map((animation) => animation.finished),
        ),
      ),
    );
    await page.screenshot({
      path: "output/playwright/ribbon-" + width + ".png",
    });
    if (width === 1440) {
      const lifted = band.locator("[data-lifted]");
      await page.mouse.move(650, 450);
      await expect(band.locator(".poster").nth(4)).toHaveAttribute("data-lifted", "");
      await page.mouse.move(790, 450, { steps: 10 });
      await expect(lifted).toHaveCount(1);
      await expect(band.locator(".poster").nth(5)).toHaveAttribute("data-lifted", "");
      await page.mouse.move(790, 50);
      await expect(lifted).toHaveCount(0);
    }
    await leaveRibbon();
    await expect(band).not.toHaveAttribute("data-active");
    await enterRibbon();
    await expect(band).toHaveAttribute("data-active");
    expect(await animationState()).toBe("idle");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(band).toBeHidden();
    await expect(letters.first()).toHaveCSS("animation-name", "none");
    const entries = page.locator(".entry:visible");
    await expect(entries).toHaveCount(projects.length);
    const search = page.getByRole("searchbox");
    await search.fill("fork");
    await expect(entries).toHaveCount(1);
    await expect(entries).toContainText("K.A.V.A.C.H");
    await search.fill("Kotlin");
    await expect(entries).toHaveCount(1);
    await expect(entries).toContainText("Calix");
    await search.fill("zzzz");
    await page.getByRole("button", { name: "Clear search" }).click();
    await expect(entries).toHaveCount(projects.length);
  });
}

test("portfolio order, artwork, case navigation and toolkit links", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const order = [
    "RoadGuard AI",
    "Mail Sentinel",
    "Folio",
    "NeuroTrace",
    "ResearchForge",
    "FraudPulse",
    "Calix",
    "K.A.V.A.C.H AI",
    "AI Image Detector",
    "Spendly",
  ];
  await expect(page.locator(".gallery .entry h3")).toHaveText(order);
  await expect(page.locator(".feature h3")).toHaveText(order.slice(0, 3));
  await expect(page.locator(".feature .scene9")).toBeVisible();
  await expect(page.locator(".feature .poster b")).toHaveText([
    "01",
    "02",
    "03",
  ]);
  await page.getByRole("button", { name: "FastAPI", exact: true }).click();
  await expect(page.locator(".related a")).toHaveText([
    order[0],
    order[1],
    order[2],
    order[4],
    order[5],
    order[7],
  ]);
  await page.goto("/work/motor");
  await page.locator(".next").click();
  await expect(page.locator("h1")).toHaveText("ResearchForge");
  await expect(page.locator(".next")).toHaveAttribute("href", "/work/fraudpulse");
});

test("ResearchForge search, demo and public verification links", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("ResearchForge Gemini MCP");
  const entry = page.locator(".entry:visible");
  await expect(entry).toHaveCount(1);
  await expect(entry.getByText("ResearchForge", { exact: true })).toBeVisible();
  const live = "https://researchforge-kappa.vercel.app/";
  await expect(entry.getByRole("link", { name: "Demo" })).toHaveAttribute(
    "href",
    live,
  );
  await entry
    .getByRole("link", { name: "Read ResearchForge case study" })
    .click();
  await expect(page.getByRole("link", { name: "Live app" })).toHaveAttribute(
    "href",
    live,
  );
  await expect(
    page.getByRole("link", { name: "Live test report" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/gauravchauhan13/ResearchForge/blob/HEAD/docs/live-test-report.md",
  );
});

test("new projects link from the grid and shortlist", async ({ page }) => {
  await page.goto("/");
  for (const slug of ["calix", "spendly", "researchforge"]) {
    const path = "/work/" + slug;
    await expect(page.locator('.entry .art[href="' + path + '"]')).toHaveCount(
      1,
    );
    await page.locator('.gallery .art[href="' + path + '"]').click();
    await expect(page).toHaveURL(new RegExp(path + "$"));
    await expect(page.locator(".study .row")).toHaveCount(4);
    await expect(page.locator(".study .poster svg > g")).toBeVisible();
    await expect(page.locator('.sources a[href*="blob"]')).toHaveCount(
      slug === "calix" ? 0 : 1,
    );
    await page.goBack();
  }
});

for (const width of [390, 1440]) {
  test(
    "each visible poster animates its own drawing " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto("/");
      const posters = page.locator(".gallery .poster");
      const animations: Record<string, string> = {
        roadguard: "drive",
        folio: "verify",
        fraudpulse: "heartbeat",
        researchforge: "verify",
        "mail-sentinel": "verify",
        calix: "unlock",
        kavach: "signal",
        motor: "wind",
        "image-detector": "scan",
        spendly: "bounce-coin",
      };
      for (const [index, project] of projects.entries()) {
        const poster = posters.nth(index);
        await poster.evaluate((el) =>
          el.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await expect
          .poll(() =>
            poster.locator("svg").evaluate((el) =>
              el
                .getAnimations({ subtree: true })
                .filter(
                  (a) => a.playState === "running" && a instanceof CSSAnimation,
                )
                .map((a) => (a as CSSAnimation).animationName),
            ),
          )
          .toContain(animations[project.slug]);
      }
      await page.waitForTimeout(1600);
      await page.locator(".gallery").screenshot({
        path: "output/playwright/drawings-" + width + ".png",
        animations: "allow",
      });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect
        .poll(() =>
          page
            .locator(".gallery")
            .evaluate(
              (el) =>
                el
                  .getAnimations({ subtree: true })
                  .filter((a) => a instanceof CSSAnimation).length,
            ),
        )
        .toBe(0);
    },
  );
}

test("intro, letter physics, avatar and keyboard modes", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-arrive", "");
  await page.waitForTimeout(1500);
  const letter = page.locator("h1 span[aria-hidden]").first();
  const r = (await letter.boundingBox())!;
  await page.mouse.move(r.x + r.width * 0.4, r.y + r.height * 0.45);
  await page.mouse.down();
  await page.mouse.move(r.x + r.width * 0.4 + 130, r.y + r.height * 0.45 + 60, {
    steps: 8,
  });
  await expect
    .poll(() =>
      letter.evaluate((el) => parseFloat(getComputedStyle(el).translate)),
    )
    .toBeGreaterThan(95);
  await page.mouse.up();
  await page.mouse.move(0, 0);
  await expect
    .poll(() =>
      letter.evaluate((el) =>
        Math.abs(parseFloat(getComputedStyle(el).translate)),
      ),
    )
    .toBeLessThan(1);
  await page.locator(".portrait").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".grin")).toHaveCSS("opacity", "1");
  await page.locator(".brand").click({ clickCount: 3 });
  await expect(root).toHaveAttribute("data-secret", "");
  await page.keyboard.press("Shift+D");
  await expect(root).not.toHaveAttribute("data-dev", "");
  await expect(page.locator(".motion-switch")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(root).toHaveAttribute("data-still", "");
  await page.reload();
  await expect(root).not.toHaveAttribute("data-arrive", "");
});
test("pendulum, gravity, related work and contact", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const id = page.locator(".id");
  await id.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await page.waitForTimeout(850);
  const r = (await id.boundingBox())!;
  await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
  await page.mouse.down();
  await page.mouse.move(r.x + r.width / 2 - 80, r.y + r.height / 2, {
    steps: 10,
  });
  await expect
    .poll(() =>
      page
        .locator(".strap")
        .evaluate((el) => Math.abs(parseFloat(getComputedStyle(el).rotate))),
    )
    .toBeGreaterThan(5);
  await page.mouse.up();
  await expect(id).toHaveAttribute("aria-pressed", "false");
  await id.focus();
  await page.keyboard.press("Enter");
  await expect(id).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(750);
  await page.screenshot({ path: "output/playwright/flip.png" });
  await page.getByRole("button", { name: "Kotlin" }).click();
  await expect(page.locator(".related a")).toHaveText(/Calix/);
  await page.locator(".gravity").click();
  await page.waitForTimeout(1100);
  await expect(page.locator(".slot button").first()).not.toHaveCSS(
    "translate",
    "0px",
  );
  await page
    .locator(".playground")
    .screenshot({ path: "output/playwright/gravity.png" });
  await page.getByRole("button", { name: /Reset/ }).click();
  await expect(page.locator(".gravity")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.locator(".sent")).toHaveText(/Copied/);
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("gauravchauhan2318@gmail.com");
});

test("primary content works without scripts", async ({ browser }) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 780 },
  });
  await page.goto("http://127.0.0.1:3146/");
  await expect(page.locator(".portrait img")).toBeVisible();
  await expect(page.locator(".gallery .entry")).toHaveCount(projects.length);
  await expect(page.locator("header button")).toHaveCount(0);
  await expect(page.locator("#skills")).toContainText("PyTorch");
  await expect(page.locator(".email")).toBeVisible();
  await page.locator(".projectLinks a").first().click();
  await expect(page.locator("h1")).toContainText("RoadGuard");
  await page.close();
});

for (const width of [390, 1440]) {
  test(
    "project simulations in gallery and studies " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 850 });
      await page.goto("/");
      const motions = [
        "merge",
        "route",
        "search",
        "readSignal",
        "readPixels",
        "confirmTap",
        "fillCategory",
        "traceSplit",
        "mail-review",
        "folioTransfer",
      ];
      const checkScene = async (i: number) => {
        const scene = page.locator(".scene" + i);
        await expect(scene.locator("figcaption")).toContainText(
          "Illustrative simulation",
        );
        await scene.evaluate((el) =>
          el.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await expect
          .poll(() =>
            scene.evaluate((el) =>
              el
                .getAnimations({ subtree: true })
                .filter(
                  (a) => a.playState === "running" && a instanceof CSSAnimation,
                )
                .map((a) => (a as CSSAnimation).animationName),
            ),
          )
          .toContain(motions[i]);
      };
      await expect(page.locator(".sim")).toHaveCount(projects.length);
      await expect(page.locator(".sim.playing")).toHaveCount(0);
      for (let i = 0; i < projects.length; i++) await checkScene(i);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await expect(page.locator(".sim.playing")).toHaveCount(0);
      await expect(page.locator(".gallery [data-playing]")).toHaveCount(0);
      await checkScene(0);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect
        .poll(() =>
          page
            .locator(".sim")
            .evaluateAll(
              (els) =>
                els.flatMap((el) => el.getAnimations({ subtree: true })).length,
            ),
        )
        .toBe(0);
      await page.emulateMedia({ reducedMotion: "no-preference" });
      for (const p of projects) {
        await page.goto("/work/" + p.slug);
        await checkScene(p.scene);
      }
    },
  );
}
for (const width of [320, 1440]) {
  test(
    "gravity keeps balls apart and supports throws " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 940 });
      await page.goto("/");
      await page
        .locator("#skills")
        .evaluate((el) =>
          el.scrollIntoView({ block: "center", behavior: "instant" }),
        );
      await page.locator(".gravity").click();
      const board = page.locator(".playground");
      const balls = page.locator(".slot button");
      const box = (await board.boundingBox())!;
      const positions = () =>
        balls.evaluateAll((els) =>
          els.map((el) => {
            const { x, y, width } = el.getBoundingClientRect();
            return { x: x + width / 2, y: y + width / 2, r: width / 2 };
          }),
        );
      await page.waitForTimeout(3200);
      const ps = await positions();
      for (const [i, p] of ps.entries()) {
        expect(p.x - p.r).toBeGreaterThanOrEqual(box.x - 1);
        expect(p.x + p.r).toBeLessThanOrEqual(box.x + box.width + 1);
        expect(p.y + p.r).toBeLessThanOrEqual(box.y + box.height + 1);
        for (const q of ps.slice(i + 1))
          expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(
            p.r + q.r - 1,
          );
      }
      const k = ps.findIndex((p) => p.y === Math.min(...ps.map((p) => p.y)));
      await page.mouse.move(ps[k].x, ps[k].y);
      await page.mouse.down();
      await page.mouse.move(box.x + 44, box.y + 120, { steps: 6 });
      await page.mouse.move(box.x + 130, box.y + 120, { steps: 4 });
      await page.mouse.up();
      await expect
        .poll(async () => (await positions())[k].x)
        .toBeGreaterThan(box.x + 143);
      await expect(page.locator(".related a")).toHaveCount(0);
      await page.getByRole("button", { name: /Reset/ }).click();
      await expect(page.locator(".playground")).toHaveAttribute(
        "data-free",
        "false",
      );
    },
  );
}

test("return to searchable projects, pause a scene and recover from no results", async ({
  page,
}) => {
  await page.goto("/work/roadguard");
  await page.getByRole("link", { name: "Selected work" }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  const filter = page.getByRole("searchbox");
  await filter.fill("kavach python");
  await expect(page.locator(".entry:visible")).toHaveCount(1);
  await expect(page.locator(".entry:visible")).toContainText("K.A.V.A.C.H");
  const scene = page.locator(".scene2");
  await scene.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  const control = scene.getByRole("button");
  await control.focus();
  await page.keyboard.press("Space");
  await expect(control).toHaveAccessibleName(/Resume/);
  await expect(scene.locator(".lens")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await page.keyboard.press("Enter");
  await expect(scene.locator(".lens")).toHaveCSS(
    "animation-play-state",
    "running",
  );
  await expect(page.locator(".cover h1 span[aria-hidden]").first()).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await filter.fill("not a project");
  await expect(page.locator(".empty")).toContainText("No projects match");
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(filter).toBeFocused();
  await expect(page.locator(".entry:visible")).toHaveCount(projects.length);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(control).toBeHidden();
});
test("mobile swipes scroll across the ID and taps flip it", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
  });
  await page.goto("/");
  const card = page.locator(".id");
  await card.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await page.waitForTimeout(700);
  const cdp = await page.context().newCDPSession(page);
  const swipe = async (dx: number, dy: number) => {
    const r = (await card.boundingBox())!;
    const x = r.x + r.width / 2,
      y = r.y + r.height / 2;
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    });
    for (let k = 1; k <= 8; k++) {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x + (dx * k) / 8, y: y + (dy * k) / 8 }],
      });
      await page.waitForTimeout(20);
    }
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  };
  await swipe(70, 0);
  await expect(card).toHaveAttribute("aria-pressed", "false");
  const before = await page.evaluate(() => scrollY);
  await swipe(0, -130);
  await expect
    .poll(() => page.evaluate(() => scrollY))
    .toBeGreaterThan(before + 35);
  await expect(card).toHaveAttribute("aria-pressed", "false");
  await page.waitForTimeout(900);
  const box = (await card.boundingBox())!;
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await expect(card).toHaveAttribute("aria-pressed", "true");
  await page.close();
});
test("blocked clipboard selects just the email address", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.locator(".address button")).toHaveText("Email selected");
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(
    "gauravchauhan2318@gmail.com",
  );
});

test("NeuroTrace links and study limits", async ({ page }) => {
  await page.goto("/work/motor");
  await expect(page.getByRole("link", { name: "Live app" })).toHaveAttribute("href", "https://neurotrace-jet.vercel.app/");
  await expect(page.getByRole("link", { name: "Research paper (PDF)" })).toHaveAttribute("href", "https://github.com/gauravchauhan13/PD-detector/blob/HEAD/research/NeuroTrace-IEEE-Paper.pdf");
  await expect(page.getByText(/10 of 15 controls/)).toBeVisible();
  await expect(page.getByText(/never returns a diagnosis/)).toBeVisible();
});

test("Mail Sentinel links and review flow", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("Gemini MCP");
  await expect(page.locator(".entry:visible h3")).toHaveText(["Mail Sentinel","ResearchForge"]);
  await page.getByRole("link", {name:"Read Mail Sentinel case study"}).click();
  await expect(page.locator("h1")).toHaveText("Mail Sentinel");
  await expect(page.locator(".sources a").first()).toHaveAttribute("href","https://github.com/gauravchauhan13/mail-sentinel");
  await expect(page.locator(".sources a").last()).toHaveAttribute("href","https://github.com/gauravchauhan13/mail-sentinel/blob/HEAD/MCP.md");
  await expect(page.locator(".next")).toHaveAttribute("href","/work/folio");
  for (const width of [320,1440]) {
    await page.setViewportSize({width,height:900});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test("featured tiles share their poster palette at both breakpoints", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const colors = await page.locator(".feature .entry").evaluateAll((cards) =>
      cards.map((card) => {
        const poster = getComputedStyle(card.querySelector(".poster")!).backgroundColor;
        const expected = (percent: number) => {
          const sample = document.createElement("div");
          sample.style.backgroundColor = "color-mix(in srgb, " + poster + " " + percent + "%, white)";
          card.appendChild(sample);
          const color = getComputedStyle(sample).backgroundColor;
          sample.remove();
          return color;
        };
        return {
          actual: [getComputedStyle(card).backgroundColor, getComputedStyle(card.querySelector(".sim")!).backgroundColor],
          expected: [expected(25), expected(7)],
        };
      }),
    );
    expect(colors).toHaveLength(3);
    for (const pair of colors) expect(pair.actual).toEqual(pair.expected);
  }
});

test("project diagrams work without scripts and the flagship compares cutoffs", async ({ browser })=>{
 const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:850}})
 for(const project of projects){
   await page.goto("/work/"+project.slug)
   await expect(page.locator(".drawing")).toHaveCount(3)
   await expect(page.locator(".branch-map .outcomes div")).toHaveCount(2)
 }
 await page.goto("/work/roadguard")
 await page.locator('label[for="cutoff-1"]').click()
 await expect(page.getByText("Kept for review")).toBeVisible()
 await page.close()
})

test("Folio links its live app and the new home and revision views",async ({page})=>{
 await page.goto("/work/folio")
 await expect(page.getByRole("link",{name:"Live app"})).toHaveAttribute("href","https://folio-notebook-pi.vercel.app/")
 await expect(page.locator(".next")).toHaveAttribute("href","/work/motor")
 await expect(page.locator(".demoScreens img")).toHaveCount(2)
 await page.locator('label[for="screen-1"]').click()
 await expect(page.locator('img[src="/folio-revision.png"]')).toBeVisible()
})

test("every case study has a practical access route",async ({page})=>{
  await page.goto("/")
  await expect(page.locator(".projectLinks a").filter({hasText:"Demo"})).toHaveCount(4)
  await expect(page.locator(".projectLinks a").filter({hasText:"Android release"})).toHaveAttribute("href",/calix\/releases\/tag\/v0.1.0$/)
  for(const p of projects){
    await page.goto("/work/"+p.slug)
    const guide=page.locator(".access-guide")
    await expect(guide.locator("h2")).toBeVisible()
    await expect(guide.locator("dd")).toHaveCount(2)
    await expect(guide.locator("a")).toHaveAttribute("href",/^https:\/\/(github.com|neurotrace-jet.vercel.app)\//)
    if(p.demoUrl)await expect(page.locator(".demoEvidence .index-head a")).toHaveAttribute("href",p.demoUrl)
  }
})
