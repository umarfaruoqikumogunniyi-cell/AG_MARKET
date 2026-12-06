
/* =====================================
   AG MARKET - COMPLETE JAVASCRIPT
===================================== */

// 1. STORE PRODUCTS

let products = [];

// 2. GET HTML ELEMENTS

const productForm = document.getElementById("productForm");

const productList = document.getElementById("productList");

const searchInput = document.getElementById("searchInput");


// 3. DISPLAY PRODUCTS

function displayProducts(items) {

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.className = "product";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₦" + Number(product.price).toLocaleString("en-NG");

        const description = document.createElement("p");
        description.textContent = product.description;

        const contact = document.createElement("p");
        contact.textContent = "Seller contact: " + product.phone;

        productCard.appendChild(image);
        productCard.appendChild(name);
        productCard.appendChild(price);
        productCard.appendChild(description);
        productCard.appendChild(contact);

        productList.appendChild(productCard);

    });

}


// 4. ADVERTISE A PRODUCT

productForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("productName").value.trim();

    const price = document.getElementById("productPrice").value;

    const description = document.getElementById("productDescription").value.trim();

    const phone = document.getElementById("productPhone").value.trim();

    const imageFile = document.getElementById("productImage").files[0];


    // CHECK PRODUCT INFORMATION

    if (!name || !price || !description || !phone || !imageFile) {

        alert("Please complete all product information.");

        return;
    }

    // CHECK IMAGE TYPE AND SIZE

    if (!imageFile.type.startsWith("image/")) {

        alert("Please select a valid image.");

        return;
    }

    if (imageFile.size > 5 * 1024 * 1024) {

        alert("Please choose an image smaller than 5MB.");

        return;
    }


    // READ PRODUCT IMAGE

    const reader = new FileReader();

    reader.onload = function() {

        const newProduct = {

            name: name,

            price: price,

            description: description,

            phone: phone,

            image: reader.result

        };

        products.push(newProduct);

        displayProducts(products);

        productForm.reset();

        alert("Your product has been added successfully!");

    };

    reader.onerror = function() {

        alert("Sorry, the image could not be uploaded.");

    };

    reader.readAsDataURL(imageFile);

});


// 5. SEARCH PRODUCTS

function searchProducts() {

    const searchText = searchInput.value.toLowerCase().trim();

    const results = products.filter(function(product) {

        return product.name.toLowerCase().includes(searchText);

    });

    displayProducts(results);

}


// 6. SEARCH WHILE TYPING

searchInput.addEventListener("input", function() {

    searchProducts();

});


// 7. WELCOME MESSAGE

console.log("Welcome to AG MARKET!");


// 8. START WEBSITE

displayProducts(products);


/* =====================================
   END OF AG MARKET JAVASCRIPT
===================================== */
