let cartData = JSON.parse(localStorage.getItem('cart')) || [];
let orderItems = document.getElementById('order-items');
let orderTotal = document.getElementById('order-total');

let total = 0;

// SHOW ITEMS
cartData.forEach(item => {
  total += item.price;

  let div = document.createElement('div');
  div.innerHTML = `
    <span>${item.name}</span>
    <span>$${item.price}</span>
  `;
  orderItems.appendChild(div);
});

orderTotal.innerText = total;

// CONFIRM ORDER
document.getElementById('checkoutForm').addEventListener('submit', function(e) {
  e.preventDefault();

  let name = document.getElementById('name').value;
  let phone = document.getElementById('phone').value;
  let address = document.getElementById('address').value;

  if (cartData.length === 0) {
    alert("Your cart is empty!");
    return;
  }

    const reqBody = {
    name: 'Hello',
    phone,
    address,
    cartData,
    total
  }
  
  fetch('/api/order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(reqBody),
  }).then(res => {
    if(!res.ok){
      throw new Error('Request Failed!');
    }
    return res.json();
  }).then(data => {
    if(data.success === true){
      console.log("Order was Successful!");
    }
  }).catch(err => {
    console.error(err)
  })


  alert(`
Order Confirmed 🎉

Name: ${name}
Phone: ${phone}
Address: ${address}
Items: ${cartData.length}
Total: $${total}
`);

  // CLEAR CART
  localStorage.removeItem('cart');
});
