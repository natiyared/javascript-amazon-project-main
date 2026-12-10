export const cart = [];

export function addToCart(productId) {
  // Trace 2: Will hold the existing cart item object if this product is already in `cart`
  let matchingItem;

  // Trace 3: Loop through `cart` and compare `productName` against each `item.productName`
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      // Trace 4: Use single `=` to assign/save `item` into `matchingItem`
      matchingItem = cartItem;
    }
  });

  // Trace 5: If a match was found, add 1 to its existing `quantity`; otherwise push a new item
  if (matchingItem) {
    matchingItem.quantity += 1;
  } else {
    cart.push({
      productId: productId,
      quantity: 1,
    });
  }
}
