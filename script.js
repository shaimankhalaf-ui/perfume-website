function addToCart(productName) {
	let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart.push(productName);
localStorage.setItem("cart", JSON.stringify(cart));
  alert("تمت إضافة " + productName + " إلى السلة بنجاح");
}

function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    alert("يرجى ملء جميع الحقول");
    return false;
  }

  if (!email.includes("@")) {
    alert("يرجى إدخال بريد إلكتروني صحيح");
    return false;
  }

  alert("شكراً لتواصلك معنا، تم إرسال رسالتك بنجاح");
  return false;
}

let box = document.getElementById("cartItems");

if (box) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length == 0) {
        box.innerHTML = "السلة فارغة";
    } else {
        cart.forEach(function(item) {
            box.innerHTML += "<p>" + item + "</p>";
        });
    }
}

function clearCart() {
    localStorage.removeItem("cart");
    location.reload();
}