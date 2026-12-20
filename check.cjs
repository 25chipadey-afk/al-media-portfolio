const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  let page = await browser.newPage();
  page.on("pageerror", (e) => console.log(e.message));
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("http://127.0.0.1:4173/", { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const assert = require("node:assert/strict");
    const angle = () =>
      page
        .locator(".tile")
        .first()
        .evaluate((el) => el.style.transform);
    const initial = await angle();
    await page.waitForTimeout(350);
    assert.notEqual(initial, await angle());
    await page.click("#pause");
    const stopped = await angle();
    await page.waitForTimeout(180);
    assert.equal(stopped, await angle());
    await page.click("#pause");
    await page.locator(".tile").nth(2).click({ force: true });
    await page.locator("dialog img").waitFor({ timeout: 2000 });
    await page.keyboard.press("Escape");
    await page.locator("nav [data-go=work]").click();
    await page.waitForTimeout(800);
    await page
      .getByRole("button", { name: "Photography", exact: true })
      .click();
    await page.click("#more");
    assert.equal(await page.locator("#grid button").count(), 12);
    await page
      .getByRole("button", { name: "Films", exact: true })
      .last()
      .click();
    await page.locator("#grid button").first().click();
    await page.locator("iframe").waitFor({ state: "attached" });
    await page.keyboard.press("Escape");
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);
    await page.locator("#profile").click();
    console.log(width, await page.locator(".card").getAttribute("class"));
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(150);
    await page.locator(".play").click({ timeout: 2000 });
    await page.waitForFunction(
      () => document.querySelector("video").currentTime > 0.1,
      null,
      { timeout: 5000 },
    );
    assert.equal(await page.locator("video").evaluate((v) => v.duration), 30);
    await page.keyboard.press("Escape");
    await page.click("#allStories");
    assert.equal(await page.locator(".chapters a:visible").count(), 21);
    await page.locator(".compare input").focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator(".compare input").inputValue(), "51");
    await page.evaluate(() => {
      window.open = (u) => (window.destination = u);
    });
    for (const [name, value] of Object.entries({
      name: "Test & Co",
      location: "Pune",
    }))
      await page.fill("#enquiry [name=" + name + "]", value);
    await page.click("#enquiry button");
    assert.equal(await page.locator('#enquiry [name=date], #enquiry [name=budget]').count(), 0);
    assert.doesNotMatch(await page.evaluate(() => decodeURIComponent(window.destination)), /Date:|Budget:|undefined/);
    assert.match(
      await page.evaluate(() => decodeURIComponent(window.destination)),
      /Pune/,
    );
    await page.click("summary");
    await page.fill("#review input[name=name]", "Demo");
    await page.fill("#review textarea", "Private example");
    await page.click("#review button");
    assert.match(
      await page.evaluate(() => decodeURIComponent(window.destination)),
      /Private feedback only/,
    );
    console.log("Forms, carousel, video, grade, gallery OK");
    await page.route("https://drive.google.com/**", (r) => r.abort());
    for (const entry of require("./site/collections.js").stories) {
      await page.goto("http://127.0.0.1:4173/stories/" + entry.slug + ".html");
      assert.equal(await page.locator("h1").textContent(), entry.title);
      assert.equal(await page.locator("iframe").count(), entry.films.length);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        true,
      );
      for (const img of await page.locator("article img").all())
        await img.evaluate((i) => i.decode());
    }
    console.log("All story pages OK");
    await page.keyboard.press("Escape");
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
