const products = [
    { name: "Football", category: "football", price: 1200 },
    { name: "Cricket Bat", category: "cricket", price: 2500 },
    { name: "Gym Dumbbells", category: "gym", price: 3000 },
    { name: "Football Shoes", category: "football", price: 4000 },
    { name: "Cricket Helmet", category: "cricket", price: 1800 }
];

const productList = document.getElementById("productList");

function displayProducts(items) {
    productList.innerHTML = "";
    items.forEach(p => {
        productList.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>Category: ${p.category}</p>
                <p>Rs. ${p.price}</p>
            </div>
        `;
    });
}

function filterProducts() {
    const category = document.getElementById("categoryFilter").value;
    const price = document.getElementById("priceFilter").value;

    let filtered = products.filter(p =>
        (category === "all" || p.category === category) &&
        (price === "" || p.price <= price)
    );

    displayProducts(filtered);
}

// Load all products initially
displayProducts(products);
