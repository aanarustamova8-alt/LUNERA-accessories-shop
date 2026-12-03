const products = [
    {
        id: 1,
        image: "images/ring.jpg",
        name: "Алтын шакек бриллиант",
        price: 150000,
      
    },
    {
        id: 2,
        image: "images/earrings.jpg",
        name: "Алтын тегерек сөйкө",
        price: 70000,
    },
    {
        id: 3,
        image: "images/necklase.jpg",
        name: "Ак таштуу алтын чынжыр ",
        price: 200000,
    },
    {
        id: 4,
        image: "images/bracelet.jpg",
        name: "Алтын билерик" ,
        price: 55000,
    },
    {
        id: 5,
        image: "images/heartnec.jpg",
        name: "Минималисттик жүрөк кулон",
        price: 67000,
    },
    {
        id: 6,
        image: "images/earrings2.jpg",
        name: "Болоттон жасалган сөйкө",
        price: 92000,
       
    },
    {
        id: 7,
        image: "images/hour.jpg",
        name: "Алтын түстүү кол саат",
        price: 320000,
    },
    {
        id: 8,
        image: "images/hair-clip.jpg",
        name: "Металл чач кыпчыткыч",
        price: 15000,
    }
];

let cart = JSON.parse(localStorage.getItem("LuneraCart")) || [];

const productList = document.getElementById("product-list");

function displayProducts() {
    productList.innerHTML = products.map(product => `
        <div class="product-grid-item">
            <div class="card product-card h-100">

                <div class="card-body">
                    <h3 class="card-title">${product.name}</h3>

                    <p class="product-price">${product.price} сом</p>

                    <img src="${product.image}" alt="${product.name}" class="product-image">

                    <button
                        class="btn btn-primary hero-btn"
                        onclick="addToCart(${product.id})">
                        Себетке кошуу
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    localStorage.setItem("LuneraCart", JSON.stringify(cart));

    displayCart();
}


function displayCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = cart.map(item => `
        <div class= "cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-product-image">
        <p>Саны: ${item.quantity}</p>
        <p>Баасы: ${item.price * item.quantity} сом</p>
        <button onclick="removeFromCart(${item.id})" class= "remove-btn">Өчүрүү</button> 
        </div>
        `).join("");

    const total = cart.reduce((sum, item)=>
        sum + item.price * item.quantity, 0);
    
    document.getElementById("total-price").textContent = total + " сом";
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    localStorage.setItem("LuneraCart", JSON.stringify(cart));

    displayCart();
}
displayProducts();
displayCart();

const orderForm = document.getElementById("order-form");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    const message = document.getElementById("form-message");

    if (name === "" || phone === "" ||  address === "") {
        message.textContent = "Сураныч, бардык талааларды толтуруңуз!";
        message.style.color = "red";
        return;
    }

    const cleanPhone = phone.replace(/[\s-]/g, "");

    if (!/^(?:\+996|0)?[0-9]{9}$/.test(cleanPhone)) {
        message.textContent = "Телефон номерин туура жазыңыз!";
        message.style.color = "red";
        return;
    }

    if (cart.length === 0) {
        message.textContent = "Алгач себетке товар кошуңуз!";
        message.style.color = "red";
        return;
    }

    message.textContent = "Заказыңыз ийгиликтүү кабыл алынды 💗";
    message.style.color = "green";

   cart = [];
   localStorage.setItem("luneraCart", JSON.stringify(cart));
   displayCart();

orderForm.reset();

    setTimeout(function() {
        message.textContent = "";
    }, 3000);

});

