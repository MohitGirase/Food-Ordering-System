

async function getMenu(){
    const menu = document.querySelector(".menu-items");

    const response = await fetch("data.json");
    const data = await response.json();

    data.forEach(item => {
        const div = document.createElement("div");
        div.className = "menu-item";
        
        div.innerHTML = `
            <div class="menu-image">
                <img src="${item.imgSrc}" alt="Food Item"></img>
            </div>
            <div class="menu-info">
                <div class="menu-text">
                    <h2 class="menu-name">${item.name}</h2>
                    <p class="price">$${item.price}/-</p>
                </div>
                <div class="add-Btn">
                    <img src="assets/addBtn.png" alt="Add Button"></img>
                </div>
            </div>
        `;
        menu.appendChild(div);
    });

    return data;
}

function takeOrder(data){
    return new Promise((resolve) => {
        setTimeout(() => {
            let order = {
                foodItems: [
                    data[Math.floor(Math.random()*data.length)],
                    data[Math.floor(Math.random()*data.length)],
                    data[Math.floor(Math.random()*data.length)],
                ]
            };
            console.log("Order Taken: ", order);
            resolve(order);
        }, 2500);
    })
};


function orderPrep(){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Order is being processed...");
            console.log("Order Preparation Status: ", {order_status: true, paid: false});
            resolve({order_status: true, paid: false});
        }, 1500);
    });
}

function payOrder(){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Order paid successfully!");
            console.log("Payment Status: ", {order_status: true, paid: true});
            resolve({order_status: true, paid: true});
        }, 1000);
    });
}

function thankyouFnc(){
    console.log("Thank you for eating with us! Have a great day!");
    // alert("Thank you for eating with us! Have a great day!");
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.backgroundColor = '#FF2424';
    toast.style.color = 'white';
    toast.style.padding = '15px 25px';
    toast.style.borderRadius = '5px';
    toast.style.boxShadow = '0 4px 6px rgba(0,0,0,0.3)';
    toast.style.zIndex = '2000';
    toast.innerText = "Thank you for eating with us! Have a great day!";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
}

const data = await getMenu();

takeOrder(data)
    .then(orderPrep)
    .then(payOrder)
    .then(thankyouFnc);
