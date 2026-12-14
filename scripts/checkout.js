import { cart, removeFromCart, updateDeliveryOption } from "./cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";
import { deliverOptions } from "../data/deliveryOptions.js";

function renderOrderSummery() {
  let cartSummeryHTML = "";
  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct;
    products.forEach((product) => {
      if (product.id === productId) {
        matchingProduct = product;
      }
    });

    const deliveryOptionId = cartItem.deliverOptionsId;

    let deliveryOption;

    deliverOptions.forEach((option) => {
      if (option.id === deliveryOptionId) {
        deliveryOption = option;
      }
    });

    const today = dayjs();
    const deliveryDate = today.add(deliveryOption.deliveryDays, "days");

    // FIXED: removed extra space before comma
    const dateString = deliveryDate.format("dddd, MMMM D");

    cartSummeryHTML += `<div class="cart-item-container js-cart-item-container-${productId}">
            <div class="delivery-date">${dateString}</div>

            <div class="cart-item-details-grid">
              <img
                class="product-image"
                src="${matchingProduct.image}"
              />

              <div class="cart-item-details">
                <div class="product-name">
                ${matchingProduct.name}
                </div>
                <div class="product-price">$${formatCurrency(matchingProduct.priceCents)}</div>
                <div class="product-quantity">
                  <span> Quantity: <span class="quantity-label">${cartItem.quantity}</span> </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <!-- FIXED: lowercase data-product-id with no spaces around = -->
                  <span class="delete-quantity-link link-primary js-delete-quantity"
                 data-product-id="${matchingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOptionHTML(matchingProduct, cartItem)}
              </div>
            </div>
          </div>`;
    // FIXED: removed extra </div> after cart-item-container's closing </div>
  });

  function deliveryOptionHTML(matchingProduct, cartItem) {
    let html = "";
    deliverOptions.forEach((deliverOption) => {
      const today = dayjs();
      const deliveryDate = today.add(deliverOption.deliveryDays, "days");

      // FIXED: removed extra spaces around comma
      const dateString = deliveryDate.format("dddd, MMMM D");
      const priceString =
        deliverOption.priceCents === 0
          ? "FREE"
          : `$${formatCurrency(deliverOption.priceCents)} - `;

      const isChecked = deliverOption.id === cartItem.deliverOptionsId;

      html += `
   <div class="delivery-option js-delivery-option"
   data-product-id = "${matchingProduct.id}"
   data-delivery-option-id = "${deliverOption.id}">
  <input
      type="radio"
      class="delivery-option-input"
        ${isChecked ? "checked" : ""}
        name="delivery-option-${matchingProduct.id}"
        />
          <div>
          <div class="delivery-option-date">${dateString}</div>
           <div class="delivery-option-price">${priceString}Shipping</div>
          </div>
          </div>`;
    });
    return html;
  }

  document.querySelector(".js-order-summary").innerHTML = cartSummeryHTML;

  document.querySelectorAll(".js-delete-quantity").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      removeFromCart(productId);

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`,
      );
      container.remove();
    });
  });

  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId, deliveryOptionId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummery();
    });
  });
}

renderOrderSummery();
