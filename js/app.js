function createOrder(order, time) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.2) {
        resolve(`Order ${order} created successfully.`);
      } else {
        reject(`Order ${order} creation failed.`);
      }
    }, time);
  })
}

function processOrder(order, time) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.2) {
        resolve(`Order ${order} processed successfully.`);
      } else {
        reject(`Order ${order} processing failed.`);
      }
    }, time);
  })
}

function deliverOrder(order, time) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.2) {
        resolve(`Order ${order} delivered successfully.`);
      } else {
        reject(`Order ${order} delivery failed.`);
      }
    }, time);
  })
}


function orderAction(order){
  text_field.innerHTML = "";
  createOrder(order, 1000 )
    .then((result) => {
      text_field.innerHTML += `<p>${result}</p>`;
      return  processOrder(order, 2000 )
    })
    .then((result) => {
      text_field.innerHTML += `<p>${result}</p>`;
      return deliverOrder(order, 3000 )
    })
    .then((result) => {
      text_field.innerHTML += `<p>${result}</p>`;
    })
    .catch((error) => {
      text_field.innerHTML += `<p>${error}</p>`;
    });
}
let text_field = document.getElementById("order_container");
let button = document.getElementById("order_button");
let orderCount = 0;
button.addEventListener("click", () => {
  orderCount += 1;
  orderAction(orderCount);
})

