const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const chrome = require("selenium-webdriver/chrome");

describe("session_10", function () {
  let driver;

  this.beforeEach(async function () {
    // Dengan headless mode
    options = new chrome.Options();
    options.addArguments("--headless");
    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .build();

    // Tanpa headless mode
    // driver = await new Builder().forBrowser("chrome").build();

    await driver.get("https://www.saucedemo.com/");
    await driver.manage().window().maximize();
  });

  this.afterEach(async function () {
    await driver.quit();
  });

  it("Login Test Case", async function () {
    // Konfirmasi halaman login terbuka
    const title = await driver.getTitle();
    assert.strictEqual(title, "Swag Labs");

    // Inisialisasi elemen pada halaman login
    const usernameField = await driver.findElement(By.id("user-name"));
    const passwordField = await driver.findElement(
      By.xpath(`//*[@id="password"]`)
    );
    const loginButton = await driver.findElement(By.className("submit-button"));
    await loginButton.isDisplayed();
    await usernameField.sendKeys("standard_user");
    await passwordField.sendKeys("secret_sauce");
    await loginButton.click();

    // Assertion kalau urlnya sudah ada inventory atau sudah berhasil login
    await driver.wait(until.urlContains("inventory"), 60000);
    assert.ok((await driver.getCurrentUrl()).includes("inventory"));

    // Assertion apps logo yang tampil pada halaman landing page itu Swag Labs
    let appsLogo = await driver.findElement(By.className("app_logo"));
    let appsLogoText = await appsLogo.getText();
    assert.strictEqual(appsLogoText, "Swag Labs");
  });

  it("Sorting Item Test Case", async function () {
    // Login terlebih dahulu
    // Konfirmasi halaman login terbuka
    const title = await driver.getTitle();
    assert.strictEqual(title, "Swag Labs");
    // Inisialisasi elemen pada halaman login
    const usernameField = await driver.findElement(By.id("user-name"));
    const passwordField = await driver.findElement(
      By.xpath(`//*[@id="password"]`)
    );
    const loginButton = await driver.findElement(By.className("submit-button"));
    await loginButton.isDisplayed();
    await usernameField.sendKeys("standard_user");
    await passwordField.sendKeys("secret_sauce");
    await loginButton.click();

    // Assertion halaman udah di landing page
    await driver.wait(until.urlContains("inventory"), 60000);
    assert.ok((await driver.getCurrentUrl()).includes("inventory"));

    // Sorting item dari Z to A
    let sortDropdown = await driver.findElement(
      By.className("product_sort_container")
    );
    await sortDropdown.click();
    // Bisa pake await sortDropdown.sendKeys("Name (Z to A)"); juga
    let sortOption = await driver.findElement(
      By.xpath(`//*[@id="header_container"]/div[2]/div/span/select/option[2]`)
    );
    await sortOption.click();

    // Get semua product name yang tampil setelah sorting
    const items = await driver.findElements(
      By.className("inventory_item_name")
    );
    const productNames = [];
    for (let item of items) {
      productNames.push(await item.getText());
    }
    // console.log("Product Names after sorting Z to A:", productNames);

    // Buat assertion untuk memastikan item terurut dari Z to A
    const expectedSortedItem = [...productNames].sort().reverse();
    assert.deepStrictEqual(productNames, expectedSortedItem);
  });
});
