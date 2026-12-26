import { renderOrderSummary } from "../../scripts/checkouts/order-summary.js";
import { cart, loadFromStorage } from "../../scripts/cart.js";

describe("test suite: renderOrderSummary", () => {
  // Shared product IDs for both specs in this suite
  const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
  const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

  beforeEach(() => {
    // Prevent saveToStorage() from writing to real browser localStorage
    spyOn(localStorage, "setItem");

    // Mount both containers so re-renders (like delete -> payment summary) never hit null
    document.querySelector(".js-test-container").innerHTML = `
      <div class="js-order-summary"></div>
      <div class="js-payment-summary"></div>
    `;

    // Seed a fresh 2-item mock cart before each spec runs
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

    loadFromStorage();
  });

  afterEach(() => {
    // Clear rendered DOM after each spec so the test runner stays tidy
    document.querySelector(".js-test-container").innerHTML = "";
  });

  it("renders the order summary correctly", () => {
    renderOrderSummary();

    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      2,
    );
    expect(
      document.querySelector(`.js-product-quantity-${productId1}`).innerText,
    ).toContain("Quantity: 2");
    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText,
    ).toContain("Quantity: 1");
  });

  it("removes a product", () => {
    renderOrderSummary();

    document.querySelector(`.js-delete-quantity-${productId1}`).click();

    // DOM checks
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      1,
    );
    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`),
    ).toEqual(null);
    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`),
    ).not.toEqual(null);
    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText,
    ).toContain("Quantity: 1");

    // Cart array state checks
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(productId2);
  });
});
