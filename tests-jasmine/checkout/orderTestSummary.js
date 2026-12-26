import { renderOrderSummary } from "../../scripts/checkouts/order-summary.js";
import { loadFromStorage } from "../../scripts/cart.js";

describe("test suite: renderOrderSummary", () => {
  it("renders the order summary correctly", () => {
    // Include both containers so this spec matches the full checkout sandbox
    // even if Jasmine runs it after "removes a product".
    document.querySelector(".js-test-container").innerHTML = `
      <div class="js-order-summary"></div>
      <div class="js-payment-summary"></div>
    `;

    // Catalog IDs for Socks (productId1) and Basketball (productId2)
    const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
    const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

    // Mock localStorage.getItem so the test starts from a deterministic 2-item cart
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliveryOptionId: "1",
        },
        {
          productId: productId2,
          quantity: 1,
          deliveryOptionId: "2",
        },
      ]);
    });

    // Hydrate cart state from the mocked storage and render the DOM
    loadFromStorage();
    renderOrderSummary();

    // Verify both product cards rendered
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      2,
    );

    // Verify scoped quantity text (innerText includes sibling links like "Update")
    expect(
      document.querySelector(`.js-product-quantity-${productId1}`).innerText,
    ).toContain("Quantity: 2");

    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText,
    ).toContain("Quantity: 1");
  });

  it("removes a product", () => {
    // Payment summary container is required so re-rendering on delete doesn't hit null
    document.querySelector(".js-test-container").innerHTML = `
      <div class="js-order-summary"></div>
      <div class="js-payment-summary"></div>
    `;

    const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
    const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

    // Seed the same 2-item mock cart (Socks + Basketball)
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliveryOptionId: "1",
        },
        {
          productId: productId2,
          quantity: 1,
          deliveryOptionId: "2",
        },
      ]);
    });

    // Spy on setItem as well if your delete handler calls saveToStorage() and you
    // want to observe/assert persistence without mutating real localStorage
    spyOn(localStorage, "setItem");

    loadFromStorage();
    renderOrderSummary();

    // Trigger the real user behavior: click Delete on Socks
    document.querySelector(`.js-delete-quantity-${productId1}`).click();

    // 1. Only 1 cart card should remain in the DOM
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      1,
    );

    // 2. Socks container should be removed from the DOM
    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`),
    ).toEqual(null);

    // 3. Basketball container should still be present with its quantity intact
    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`),
    ).not.toEqual(null);
    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText,
    ).toContain("Quantity: 1");
  });
});
