import { Builder, Browser } from "selenium-webdriver";

async function main() {
    const driver = await new Builder()
        .forBrowser(Browser.CHROME) // Bisa diganti dengan Browser.EDGE, Browser.FIREFOX, dll.
        .build();

    try {
        await driver.get("https://www.google.com");
        console.log(await driver.getTitle());
        await driver.sleep(3000);

    } finally {
        await driver.quit();
    }
}

main().catch(console.error);
