let productsHtml = "";
const cart = JSON.parse(localStorage.getItem("cart")) || [];

products.forEach((product) => {
  productsHtml += `<div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
           ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents / 100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select class="select-value">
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
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary" data-product-name="${
            product.name
          }"data-product-id="${product.id}"
          data-product-price="${product.priceCents}" data-product-image="${
    product.image
  }">
            Add to Cart
          </button>
        </div>`;
});
document.querySelector(".products-grid").innerHTML = productsHtml;
document.querySelectorAll(".add-to-cart-button").forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;
    const productName = button.dataset.productName;
    const productPrice = button.dataset.productPrice;
    const productImage = button.dataset.productImage;
    const quantity = Number(
      button.closest(".product-container").querySelector(".select-value").value
    );

    const cartEle = document.querySelector(".cart-quantity");
    const cartQuantity = Number(cartEle.innerText);
    console.log(cartQuantity);
    cartEle.innerText = cartQuantity + quantity;
    const existingItem = cart.find((item) => item.productId === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        productId: productId,
        productName: productName,
        quantity: quantity,
        price: productPrice,
        image: productImage,
      });
    }
    localStorage.setItem("cart", JSON.stringify(cart));

    console.log(cart);
  });
});
