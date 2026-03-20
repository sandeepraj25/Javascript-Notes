// zomatato application system
function orderPlaced(callback) {
    console.log("Payment is in progress...");

    setTimeout(() => {
        console.log("Your payment has been successfully completed! Order Placed.");
        callback();
    }, 3000);
}

function orderPreparing(callback) {
    console.log("Your food is starting to prepare. Please wait!");

    setTimeout(() => {
        console.log("Your food is prepared and ready for delivery!");
        callback();
    }, 5000);
}

function pickupDelivery(callback) {
    console.log("Delivery Boy (Roshan) is on the way to the restaurant.");

    setTimeout(() => {
        console.log("I have picked up your order.");
        callback();
    }, 3000);
}

function deliverOrder(){
    console.log("i am on the way to delivery your order")

    setTimeout(()=>{
        console.log("Your order has been delivered successfully")
    },3000)
}
// this is callback hell    
orderPlaced(() => {
    orderPreparing(() => {
        pickupDelivery(()=>{
            deliverOrder();
        });
    });
});
