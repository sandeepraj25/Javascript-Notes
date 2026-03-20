// object 
// const users ={
//     name: "Sandeep",
//     Branch: "CSE-DS",
//     Roll:10622200,
//     Course: "B.Tech in computer Science & Engineering",
//     Email: "sandeepraj.work@gmail.com",
//     Aadhar: 1234567890,
//     College:"MAIT",
//     Fees: 200000
// }
// console.log(users)
//Perfrom CRUD Operation- Create, Read, Update & Delete
// console.log(users.Fees)
// users.Aadhar=568912305
// delete users.Fees
// console.log(users)

//important Point
// console.log(Object.keys(users))
// console.log(Object.entries(users))
// console.log(Object.values(users))
// use of For Loop in object

// for (let num in users){
//     // console.log(num)
//     console.log(num,users[num])
// }
//For of Loop in array
// for(let keys of Object.keys(users)){
// console.log(keys);
// }
// const temparr =Object.keys(users);
// console.log(temparr);
// for(let keys of temparr){
//     console.log(keys);
//     }
// for (let values of Object.values(users)){
//     console.log(values)
// }
// for (let values of Object.entries(users)){
//     console.log(values)
// }
// for (let [keys,values] of Object.entries(users)){
//         console.log(keys,values)
//  }
// console.log(Object.entries(users));
// const users ={
//     name: "Sandeep",
//     Branch: "CSE-DS",
//     Roll:10622200,
//     Course: "B.Tech in computer Science & Engineering",
//     Email: "sandeepraj.work@gmail.com",
//     Aadhar: 1234567890,
//     College:"MAIT",
//     Fees: 200000
// }
// const {name,Fees} = users; //object ka desctructring karna
// console.log(name,Fees)
// const arr= [10,20,3,4,0,6,1]
// const[first,second]=arr;
// console.log(first,second)

//Function Calling 
// const users = {
//     name: "Sandeep",
//     Branch: "CSE-DS",
//     Roll: 10622200,
//     Course: "B.Tech in computer Science & Engineering",
//     Email: "sandeepraj.work@gmail.com",
//     Aadhar: 1234567890,
//     College: "MAIT",
//     Fees: 200000,
//     greeting: function () {
//         console.log(`strike is comming on 18 october ${this.name}`);
//         return 20;
//     }
// }
// users.greeting();
//Nested Object
// const users = {
//     name: "Sandeep",
//     Branch: "CSE-DS",
//     Roll: 10622200,
//     Course: "B.Tech in computer Science & Engineering",
//     Email: "sandeepraj.work@gmail.com",
//     Aadhar: 1234567890,
//     College: "MAIT",
//     Fees: 200000,
//     Address: {
//         District: "North Delhi",
//         Pincode: 110092,
//     }
// }
// console.log(users.Address.Pincode)        //shallow copy
// const user2 = {...users}  
// user2.name = "Mandeep"
// user2.Address.District ="rohini"
// console.log(users.Address.District);  

// const user2 = structuredClone(users)
// user2.Address.District ="rohini"
// console.log(users)
const sym = Symbol("id")
const user ={
    name: "Sandeep",
    roll: 10622200,
    0: 10,
    1: 12,
    2: 13,
    [sym]: "hello world"
}
console.log(user[sym])