// // //three type of scope
// // //1. global scope - which can access by anyone
// // //2. functional scope - which can only access inside function.
// // //3. block level scope - which can only access in block only

// // let a = 10;  // it is global scope
// // const b = 20;

// // if(true){   // it is block level scope
// //     let d = 45;
// //     // console.log(b)
    
// //     var f = 30; // can be access only from block
// // }
// // console.log(f)
// // function greet(){ // it is functional scope
// //     let k = 100;
// //     // console.log(a)
// // }
// // greet();
// // console.log(d) // cannot be access block level because it is outside
// // console.log(k) // cannot be access functional scope. because it is outside

// //implemenet banking system

// // function createbankaccount(){
// //     let balance = 1500;
// //     const user = {
// //         deposit: function(amount){
// //             if(typeof amount==="number"&& amount>0){
// //                 balance+=amount;
// //                 return balance;
// //             }
// //         },
// //         withdraw: function(amount){
// //             if(typeof amount==="number"&& amount>0 && balance>=amount){
// //                 balance-=amount;
// //                 return balance;
// //             }
// //         },
// //         getbalance: function(){
// //             return balance;
// //         }
// //     }
// //     return user;
// // }
// // const customer = createbankaccount();
// // console.log(customer.withdraw(200));


// //higher order function
//  function double(value){
//     return function execute(num){
//         return num*value;
//     }
//  }
//  const n= double(20);
//  console.log(n(8))

//Foreach, Filter, Reducer, Map, set

// const arr =[10,2,0,25,56,4,7,78]
// // let sum = 0;
// arr.forEach((number,index,arr)=>{
// //  sum +=number;
// console.log(number,index,arr);
// })
// console.log(sum);

//filter use for filter by product asc or desc
// const arr = [45,6,45,5,256,6,2,5654,554]
// const newarray =arr.filter((number)=>number>56)
// console.log(newarray)

//make custom filtering methods using - Function
// const arr = [45,6,45,5,256,6,2,5654,554]
// arr.filtering = function(compare){
//     const ans = [];
//     for (let num of this){
//         if (compare(num)){
//             ans.push(num);
//         }
//     }
//     return ans;
// }
// const newarr = arr.filtering((num)=>num>25);
// console.log(newarr);


//real world problem of filtering data;

// const products = [
//     {
//       id: 1,
//       name: "Wireless Bluetooth Headphones",
//       category: "Electronics",
//       price: 1999,
//       discountPrice: 1499,
//       rating: 4.5,
//       stock: 32,
//       available: true,
//       brand: "SoundBeat",
//       image: "https://via.placeholder.com/300x300?text=Headphones",
//       description: "Comfortable over-ear headphones with noise cancellation and 20-hour battery life."
//     },
//     {
//       id: 2,
//       name: "Smart Fitness Watch",
//       category: "Wearables",
//       price: 4999,
//       discountPrice: 3799,
//       rating: 4.2,
//       stock: 18,
//       available: true,
//       brand: "FitPulse",
//       image: "https://via.placeholder.com/300x300?text=Smart+Watch",
//       description: "Track your heart rate, steps, and sleep with this stylish fitness smartwatch."
//     },
//     {
//       id: 3,
//       name: "Men's Casual Sneakers",
//       category: "Fashion",
//       price: 2499,
//       discountPrice: 1999,
//       rating: 4.4,
//       stock: 0,
//       available: false,
//       brand: "UrbanWalk",
//       image: "https://via.placeholder.com/300x300?text=Sneakers",
//       description: "Lightweight sneakers perfect for daily wear and casual outings."
//     },
//     {
//       id: 4,
//       name: "Gaming Laptop",
//       category: "Computers",
//       price: 74999,
//       discountPrice: 69999,
//       rating: 4.8,
//       stock: 12,
//       available: true,
//       brand: "XenonTech",
//       image: "https://via.placeholder.com/300x300?text=Gaming+Laptop",
//       description: "High-performance gaming laptop with RTX graphics and 16GB RAM."
//     },
//     {
//       id: 5,
//       name: "Cotton T-Shirt (Pack of 3)",
//       category: "Clothing",
//       price: 999,
//       discountPrice: 749,
//       rating: 4.1,
//       stock: 60,
//       available: true,
//       brand: "StyleHub",
//       image: "https://via.placeholder.com/300x300?text=Cotton+Tshirt",
//       description: "Soft cotton t-shirts available in multiple colors for everyday comfort."
//     },
//     {
//       id: 6,
//       name: "Wireless Mouse",
//       category: "Accessories",
//       price: 799,
//       discountPrice: 499,
//       rating: 4.3,
//       stock: 0,
//       available: false,
//       brand: "ClickPro",
//       image: "https://via.placeholder.com/300x300?text=Wireless+Mouse",
//       description: "Smooth and precise wireless mouse with ergonomic design."
//     },
//     {
//       id: 7,
//       name: "4K Smart LED TV",
//       category: "Electronics",
//       price: 54999,
//       discountPrice: 48999,
//       rating: 4.7,
//       stock: 8,
//       available: true,
//       brand: "VisionX",
//       image: "https://via.placeholder.com/300x300?text=Smart+TV",
//       description: "Ultra HD 4K Smart TV with built-in streaming apps and Dolby sound."
//     },
//     {
//       id: 8,
//       name: "Wireless Earbuds",
//       category: "Electronics",
//       price: 2999,
//       discountPrice: 1999,
//       rating: 4.5,
//       stock: 25,
//       available: true,
//       brand: "BeatPods",
//       image: "https://via.placeholder.com/300x300?text=Earbuds",
//       description: "Compact earbuds with touch control and 24-hour playback time."
//     },
//     {
//       id: 9,
//       name: "Office Chair Ergonomic",
//       category: "Furniture",
//       price: 8999,
//       discountPrice: 7499,
//       rating: 4.6,
//       stock: 10,
//       available: true,
//       brand: "ComfySeat",
//       image: "https://via.placeholder.com/300x300?text=Office+Chair",
//       description: "Ergonomic office chair with lumbar support and adjustable height."
//     },
//     {
//       id: 10,
//       name: "Backpack for Laptop",
//       category: "Accessories",
//       price: 1499,
//       discountPrice: 1199,
//       rating: 4.4,
//       stock: 28,
//       available: true,
//       brand: "GearMax",
//       image: "https://via.placeholder.com/300x300?text=Backpack",
//       description: "Durable and water-resistant backpack with padded laptop compartment."
//     }
//   ];
  
//  const newproduct= products.filter((product)=>product.price>500).sort((a,b)=>b.price-a.price);
//  console.log(newproduct);

//use of map here
//  const ans = products.map((products)=>({name:products.name,price:products.price}))
//   console.log(ans);

//reduce
//accumulator = sum = 0;
//accumulator = 1400

// const totalprice = products.reduce((accumulator,currentvalue)=>{
//     if(currentvalue.available)
//         return accumulator+currentvalue.price;
//     else
//     return accumulator;
// },0);
// console.log(totalprice)

// //data structure - SET - Which allow only unique value its means no duplicate. example
//  const arr = [10,5,6,5,6,62,5,6,51,26,4,469]
//  const s1 = new Set(arr);
//  s1.add(55)
//  s1.delete(10,5,6)
//  console.log(s1)

//real world use of set

// const email = ["sk@gmail.com","rb@gmail.com","tre@gmail.com","sk@gmail.com"]
// const s1 = new Set(email);
// for(let num of s1){
//     console.log(s1)
// }

//map
const m1 = new Map([
    ["sandeep",40],
    [2, "sandeep"],
    [true,12],
    [[10,50,53,89],"mohit"]

]);
m1.set({name:"sandeep",age:40},false);
console.log(m1);
