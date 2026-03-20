//strict vs non-strict mode in javascript;

//strict mode is new concept is js for prevent same type of class or without varible declare to 
//prevent from code bugs

// 'use strict'
// var a= 10;
// var b = 25;
// console.log(a,b)

// document.getElementById("first") // we cant use this because its give error due to its only run inside
// console.log(document) // the window and in node js we use - " global"

// const Element = document.getElementById("first") 
// console.log(globalThis) // we use this here

// use of this keywords

// this keywords is used to global access but in nodejs they mark as empty{}
// 'use strict'
// console.log(this)

// const user ={
// name:"sandeep",
// age: 20,
// greet: function(){
//     console.log (`hi ${this.name}`)
// }
// }
// function greet(){
// console.log(`hii${this.name}`)
// }
// const user1 ={
//  name: "sandeep",
//  age:10
// }

// const user3={
//     name:"mandeep",
//     age:25
// }
// // user.greet();
// greet.call(user3)


// const user1 = {
//     name: "sandeep",
//     age: 10
// }

// const user3 = {
//     name: "mandeep",
//     age: 25
// }
// function incrementAge(value, age) {
//     this.age += value;
//     this.name = name;
//     console.log(this.age)
// }
// incrementAge.call(user1,[10,"mohan"])


// class person {
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
// };

// const p1 = new person("sandeep", 20);
// console.log(p1);

// const stopwatch={
//     second:0,
//     start: function(){
//         console.log(this);
//         setInterval(()=>{
// this.second++;
// console.log(this.second)
//         },1000)
//     }
// }
// stopwatch.start()

// this keywords: global scope in node js:{}; but in window object