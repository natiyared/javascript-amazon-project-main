import { cart } from "./cart.js";
import { products } from "../data/products.js";
let productsHTML = "";

products.forEach((product) => {
  productsHTML += `<div class="product-container">
          <div class="product-image-container">
            <img
              class="product-image"
              src="${product.image}"
            />
          </div>

          <div class="product-name limit-text-to-2-lines">
           ${product.name}
          </div>
          <div class="product-rating-container">
            <img
              class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png"
            />
            <div class="product-rating-cou         nt link-primary">${product.rating.count}</div>
          </div>

          <div class="product-price">$${(product.priceCents / 100).toFixed(2)} </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png" />
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" 
          data-product-id = "${product.id}">Add to Cart</button>
        </div>
  `;
});

document.querySelector(".js-product-grid").innerHTML = productsHTML;

document.querySelectorAll(".js-add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    // Trace 1: Read the clicked product name from the button's `data-product-name` attribute
    const productId = button.dataset.productId;

    // Trace 2: Will hold the existing cart item object if this product is already in `cart`
    let matchingItem;

    // Trace 3: Loop through `cart` and compare `productName` against each `item.productName`
    cart.forEach((item) => {
      if (productId === item.productId) {
        // Trace 4: Use single `=` to assign/save `item` into `matchingItem`
        matchingItem = item;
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

    let cartQuantity = 0;
    cart.forEach((item) => {
      cartQuantity += item.quantity;
    });

    // Trace 6: Check `cart` in the console—clicking the same item twice should show `quantity: 2`

    document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;
    console.log(cartQuantity);
    console.log(cart);
  });
});
