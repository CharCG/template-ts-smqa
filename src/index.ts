import assert from 'node:assert';
import { Builder, Browser, WebDriver, By, until } from 'selenium-webdriver';

async function main() {
  const driver = await new Builder().forBrowser(Browser.CHROME).build();

  try {
    await tc_01(driver);
  } catch (error) {
    console.error(`[ERROR] Failed to Execute: ${error}`);
  } finally {
    await driver.quit();
  }
}

async function tc_01(driver: WebDriver) {
  await driver.get('https://www.saucedemo.com/');

  await driver.findElement(By.id('user-name')).sendKeys('standard_user');
  await driver.findElement(By.id('password')).sendKeys('secret_sauce');
  await driver.findElement(By.id('login-button')).click();

  await driver.wait(until.urlContains('/inventory.html'), 5000);

  const currentUrl = await driver.getCurrentUrl();
  assert.ok(currentUrl.includes('/inventory.html'), '[ERROR] Failed to Navigate');

  console.log('[PASS] TC01 / User Login');
}

main();
