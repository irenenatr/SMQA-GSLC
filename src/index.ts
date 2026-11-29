import assert from "node:assert";
import { Builder, Browser, By, until } from "selenium-webdriver";

async function main() {
    const driver = await new Builder()
        .forBrowser(Browser.CHROME) // Bisa diganti dengan Browser.EDGE, Browser.FIREFOX, dll.
        .build();

    try {
        // 1. Buka website SauceDemo
        await driver.get("https://www.saucedemo.com");
        await driver.manage().window().maximize();
        
        // 2. Isi username dan password lalu klik login
        const username = await driver.findElement(By.id("user-name"));
        const password = await driver.findElement(By.id("password"));
        await username.sendKeys("standard_user");
        await password.sendKeys("secret_sauce");

        const loginBtn = await driver.findElement(By.id("login-button"));
        await loginBtn.click();

        // 3. Tunggu dan verifikasi URL pindah ke halaman inventory
        const expectedURL = "https://www.saucedemo.com/inventory.html";
        await driver.wait(until.urlIs(expectedURL), 5000);
        assert.strictEqual(
            await driver.getCurrentUrl(),
            expectedURL,
            "Gagal masuk ke halaman inventory"
        );

        // 4. Klik tombol Add to cart untuk produk Sauce Labs Backpack
        const addToCartBtn = await driver.wait(
            until.elementLocated(By.id("add-to-cart-sauce-labs-backpack")), 5000
        );
        await addToCartBtn.click();

        // 5. Tunggu dan verifikasi badge keranjang muncul dengan nilai 1
        const cartBadge = await driver.wait(
            until.elementLocated(By.className("shopping_cart_badge")), 5000
        );
        const badgeText = await cartBadge.getText();
        assert.strictEqual(
            badgeText, "1", `Jumlah keranjang tidak sesuai, dapat: ${badgeText}`
        );

        console.log("Test Passed");
        await driver.sleep(5000);

    } finally {
        await driver.quit();
    }
}

main().catch((err) => {
    console.error("Test Failed:", err);
    process.exit(1);
});