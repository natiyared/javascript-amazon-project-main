import { addToCart, cart, loadFromStorage } from "../scripts/cart.js";

describe("test suite: addToCart", () => {
  it("add an existing product to the cart", () => {
    spyOn(localStorage, "setItem");
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
          quantity: 1,
          deliveryOptionId: "1",
        },
      ]);
    });
    loadFromStorage();
    addToCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    expect(cart.length).toEqual(1);
    // MISSED: Verify saveToStorage() payload (key + updated JSON), not just count
    // MISSED/CHECK: addToCart only calls setItem once here; (2) will likely fail unless cart.js differs
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    // MISSED: Verify the if (matchingItem) branch incremented Socks quantity from 1 -> 2
    expect(cart[0].quantity).toEqual(2);
  });

  it("add a new product to the cart", () => {
    spyOn(localStorage, "setItem");
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([]);
    });
    loadFromStorage();
    addToCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    // MISSED: Confirm the new Socks slip starts at quantity 1
    expect(cart[0].quantity).toEqual(1);
  });
});
