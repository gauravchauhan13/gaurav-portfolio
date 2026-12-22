# Local QA • 22 December 2026

The test matrix covers the homepage and seven case studies in Chrome at 320, 375, 390, 430, 768, 1024, 1440 and 1920 CSS pixels. It checks page responses, headings, console errors and overflow. The 390px run uses axe WCAG 2.0 and 2.1 A and AA tags on all eight pages. Automated checks cannot establish full conformance.

Interaction checks cover the intro, continuous letter drift, drag and return, avatar expression, developer shortcut, automatic reduced motion, ID, gravity, related studies, contact, project search, single ribbon and seven animated cover drawings. A separate test loads the homepage without JavaScript and follows a project link. Desktop and phone screenshots are in output/playwright.

The local PDF, social card, sitemap and robots file returned HTTP 200. The GitHub profile, seven project repositories and linked source files returned 200. The RoadGuard dashboard returned 200 on retry after an initial timeout. LinkedIn returned 999 and LeetCode returned 403 to automated requests. Human access and email delivery are unverified. No external messages were sent.

This review covers a local production build. The currently published version predates the redesign. Physical devices and other browser engines were outside this test run.

Before the four additional simulations and gravity changes, mobile Lighthouse measured the local production homepage at 84 performance, 100 accessibility, 100 best practices and 100 SEO (output/verified-lighthouse.json). First contentful paint was 1.6 s, largest contentful paint 3.3 s, total blocking time 340 ms and cumulative layout shift 0. Performance missed the target of 95. Profile rendering and hydration on a physical midrange phone before adding further motion. The 640px AVIF weighs 41,536 bytes. Deferring offscreen poster rendering interfered with reduced-motion changes in Chrome and was reverted.
Final production build, ESLint, TypeScript and all 21 Playwright tests passed. The additional tests verify seven simulations in the gallery and case studies, reduced motion, ball separation and throw momentum. Cover dimensions were rechecked at 320px and 1440px.
