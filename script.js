// // Variable kaise banate hain

// console.log("sandeep");

// let a = 10;
// a = 20;    // we can change value 
// console.log(a);

// const account = 1234
// account = 1500  // we cannot change value
// console.log(account);

// // //old way of variable declaration
// var a = 20; //they take same type of value and also print scope variable
// var a = 40; // now its is not use 
// console.log(a)

// // Data Type

// // 1. Primitive Data -> Number, string, Boolean, undefined, null, BigInt, Symbol

// // Number
// let a= 10;
// console.log(a)

// // String
// const name = "Sandeep"
// console.log(name);

// // Boolean
// let login = true;
// let f = false;
// console.log(login, f);

// // undefined
// let users;
// console.log(users);

// // BigInt
// let num = 1546849844321n;
// console.log(num);

// // null
// let wheather = null;
// console.log(wheather)

// // Symbol
// const id1 = Symbol("id"); 
// console.log(id1);

// 2. Non-Primitive Data -> Function, 
// Array, Object, Function

// let arr = [ 123,"Sandeep", 12.5, true];
// console.log(arr);
// console.log(typeof arr)

// let obj ={
//     name: "sandeep",
//     roll: 25666,
//     college: "MAIT",
//     course: "CSE-DS",
//     hobbies: "Software Eng",
//     interest:"google, Microsoft, Oracle, Accenture, Apple, Paypal. Razorpay"
// }
// console.log(obj)
// console.log(typeof obj)

// let s = function add(){
//     console.log("Hello Sandeep")
// }
// s();

// // Primitive datatype is -  immutable which means value cannot be changed

// let a = 20;
// b = 30;
// let str = "Sandeep"
// str[0] = "M";
// console.log(str)

// let a= 10;
// b = 20;
// b=a
// a= 40
// console.log(a,b)

// let obj ={
//     name: "sandeep",
//     roll: 4525
// }
// let obj2=obj;
// obj2.name="roshan";
// console.log(obj);

// // Non Primitive data type is - mutable which means value can be changed

// let student ={
//     name: "sandeep",
//     roll: 52566,
//     course: "CSE-DS"
// }
// student.name= "Roshan"
// console.log(student)

// let arr= [10, 20, 30, 40, 50 ]
// arr.push(100) //value is added 
// arr[0]= 70; // value is changed
// console.log(arr)

// Arithmetic operator in JS
// let a = 10;
// let b = 30;
// // x = a+b;
// // x = a-b;
// // x = a*b;
// // x = a/b;
// // x = b%a
// console.log(x);

// Assignment Operator

// let a = 10;
// let b = 40;
// // x = a+=b;
// // x = a-=b;
// // x = a*=b;
// // x = a/=b;
// // x = b%=a;
// console.log(x)

// comparison Operator

// let a = 10;
// // let b = "20";
// let b = "20"
// console.log(a==b); // no strict just convert string to number
// console.log(a===b); // strict checking 

// Nan and Convert in to Number

// let a = 121;
// let a = "121abc"; //not a Number 
// let b = Number(a);
// console.log(typeof b)

//Convert Number in to String
// let a = 10;
// let b = String(a);
// console.log(b)
// console.log(typeof b)

// console.log(Number(null));
// console.log(Number(true));
// console.log(Number(false));
// console.log(String(true));
// console.log(String(100));
// console.log(String(false));
// console.log(Number(undefined));
// console.log(Boolean(100))
// console.log(Boolean(undefined))
// console.log(Boolean(null))
// console.log(Boolean(true))

//Computer science Challenging Question 

// let a = 0.2;
// let b = 0.3;
// let c = a+b;
// console.log(c==0.5)


// let a = 0.1;
// let b = 0.2;
// let c = a+b;
// console.log(c==0.3)
// console.log(c)

// Some Rules in Js are
// console.log(null==undefined);
// console.log(null===undefined);
// console.log(null==0);
// console.log(null=="");
// console.log(null==false);
// console.log(null==true);

// if we use >,<, <=, >=( null --> Number, undefined--> NaN)
// console.log(null>=0);
// console.log(null<=0);
// console.log(null>0);
// console.log(null<0);
// console.log(null>=undefined);
// console.log(undefined>=0)

// console.log("Rohit"<"Sandeep") //they compare letter by letter using ascii number
// console.log("Rohit"<"sandeep") //they compare letter by letter using ascii number
// console.log("Rohit">"Sandeep")

// console.log(null>"")
// console.log(NaN==NaN)

// use of Loop Concept Here

// for ( let i = 0; i<20; i++){
//     console.log(i);
// }
// while loop
// let i = 0; 
// while(i<10)
// {
//     console.log(i)
//     i++;
// }
// let i = 0;
// do {
//     console.log(i); 
//     i++;
// }while(i<1000000000);

// if else condition check 
//  let age = 19;
//  if (age >= 18){
 
//  console.log("This is Older");
// }
// else{
//     console.log("Not Eligible");
// }

// check for Kids, Young, Older by condition if, else if , else
// let age = 30;
// if (age<=18){
//     console.log("This is Kids")
// }
// else if (age>=18&& age<=30){
//     console.log("This is Younger")
// }
// else {
//     console.log("This is Older")
// }

// logical operator 
// &&, ||
// console.log(true&&true)
// console.log(false&&false)
// console.log(true&&false)
// console.log(false&&true)

// console.log(true||true)
// console.log(false||false)
// console.log(true||false)
// console.log(false||true)

// let a = "Sandeep";
// let b = "Mandeep";
// let c = a&&b;
// console.log(c)

// let a = "Sandeep";
// let b = "";
// let c = a&&b;
// console.log(c)

// let a = "";
// let b = "Mandeep";
// let c = a&&b;
// console.log(c)

// let a = 0;
// let b = 10;
// // if 1st condtion is true then give output of 2nd conditions -->true
// //if 1st condition false then give output of 1st condition --> false
// console.log(a&&b)

// now OR Condition ||

// let a = 10;
// let b = 20;
// console.log(a||b)

// //!=
// console.log(4!=5)
// console.log(5!=8)
// console.log(8!=8)

//Homework Question & AND, | OR, 

// let a = 20;
// let b = 30;
// console.log(a&&b);

// let a = 100;
// let b = 45.8523;
// // let c = b.toFixed(1);
// // console.log(typeof c)
// // console.log(b.toPrecision(5))
// console.log(b.toString())

// let a = new Number(10);
// let b = new Number(20);
//  console.log(a==b)
// console.log(a);
// console.log(typeof a)

// console.log(Boolean())
// let a = 10;
// let b = a;
// console.log(b)

// console.log(Math.LN10) 
// console.log(Math.max(10, 202, 100, 111))
// console.log(Math.ceil(12.525))
// console.log(Math.SQRT2)
// console.log(Math.floor(22.58))
// console.log(Math.random()) //this generate number between(0,1) random not 1 included

// console.log(Math.random()*10); // for generate random number between 0 to 0.999999
// console.log(Math.floor(Math.random()*10));  // for generate random number between 0 to 9
// console.log(Math.floor(Math.random()*10+1)) // for generate random number between 0 to 10
// console.log(Math.floor(Math.random()*6+1))  //  for generate random number between 0 to 6
// for generate number between 15-25
// console.log(Math.floor(Math.random()*11)+15)  // for generate number between 15-25


// Strings in Javascript

// const str1 = "Sandeep";
// const str2 = 'Sandeep Raj';
// const day = 18;
// const str3 = `Sandeep is Comming Soon ${day}`;
// const str3 = `Sandeep is Comming Soon ${str1,day}`;
// console.log(str3)

// let day = "Monday";
// let day2 = "Tuesday";
// // let day3 = `Sandeep is ${day}`; // only work on backtrick
// let day3 = "Sandeep is ${day}";// not work on double slash
// console.log(day3);

// const str = `Hello Sandeep `;
// // console.log(str.length) // they also count space between characters
// // console.log(str[11]); // output is "e" by using indexing
// console.log(str.toUpperCase())
// console.log(str.toLowerCase());

// const str = `Hello Sandeep Bro kaise ho Sandeep`;
// console.log(str.indexOf('Sandeep'));
// console.log(str.lastIndexOf('Sandeep'));
// console.log(str.includes('Sandeep'));
// console.log(str.slice(1,8))
// console.log(str.slice(8));
// console.log(str.slice(-4))
// console.log(str.slice(-4, -1))

// const str= "Hello Sandeep Bhai";
// console.log(str.substring(4,10));

// const a = "Sandeep";
// const b = "Raj"
// // const c= a+b;
// const c= a+" "+b; // for print gap between sandeep and Raj
// console.log(c)

// console.log(24+"Sandeep");
// console.log(56+"Sandeep"+10);
// console.log(89+52+"Sandeep"+100);
// const a = "Hello Driver kaise ho Driver";
// // console.log(a.replace("Driver", "Skrewdriver"));
// console.log(a.replaceAll("Driver", "Skrewdriver"));

// const names =" Sandeep   r   aj"
// console.log(names.trim())

// const name = "Sandeep, Mohit, Roshan, Sohit";
// console.log(name.split(","));

// Now How to insert Current Date & Time in Js in your computer

// const now = new Date();
// console.log(now);
// console.log(now.toString());
// console.log(now.toISOString());
// console.log(now.toLocaleString())

// local time chal raha hai
// console.log(now.getDate())
// console.log(now.getDay())
// console.log(now.getFullYear())
// console.log(now.getMinutes())


// Days = (Mon-1, Tues-2)
// Months = (Jan-0, Feb-1)

// const now = new Date(2025,10,11,5,57,222);
// console.log(now)
// console.log(now.toString())

//Find Timestamp 
// const now = Date.now();
// console.log(now); // this formate give output in milliseconds
// const date = new Date (1760272857016);
// console.log(date);
// console.log(date.toString);
// const date = new Date (0); // started date - 01/01/1970 in js
// console.log(date);
// console.log(date.toString());


// Array in Javascript

// let marks1 = 98;
// let marks2 = 100;
// let marks3 = 74;
// let marks4 = 85;

// let marks = [98, 100, 74, 85]
// console.log(marks[1])
// let arr = [100,"Sandeep",45,12,32,true];
// console.log(arr);
// console.log(arr[1]) // access particular elements in array
// arr[1] = "mandeep"; //change elements in array
// console.log(arr);
// arr.push("SANDEEP") //add new elements in array by push operation end
// arr.push(62) // add new elements in array by push operation end
// console.log(arr);
// // pop [delete] operation in js
// arr.pop()
// console.log(arr)

// Add Array elements in  First and Delete Array Elements From First.
// const arr = [100,25,10,30,36]
//  arr.unshift(41); // add elements in 1st position
// arr.shift(98); // delete elements in 1st position
// console.log(arr)

//LOOP IN ARRAY
// let arr = [10,20,2,63,]
// for(let i=0; i<arr.length;i++){
//     console.log(arr[i]);
// }
// for(let num of arr){
//     console.log(num);
// }

// let arr= [10,11,12,13,14,15]
// let arr2=arr;
// arr.push(50);
// console.log(arr);

// const arr = [10,12,1,3,1,,52,145];
// arr = [14,15,2,5,5,6,7]; // we cannot add new array. because its constant
// console.log(arr);

//Difference Between Slice and Splice
// const arr = [10,20,30,40,50,60]
// const arr2 = arr.slice(1,5)
// console.log(arr2);
// const arr = [14,15,16,18,12]
// const arr3 = arr.splice(1,3,"Sandeep",10)
// console.log(arr)

// const arr = [10,11,12,14,56]
// const arr1 = [15,13,23,29,"Sandeep"];
// const arr2 = [true, false, "jehanabad", "bihar"];
// const arr3 = [...arr,...arr1,...arr2]; //SPREAD OPERATOR -COMBINED ARR. ARR2, ARR3
// console.log(arr3);
// const names = ["Sandeep", "Mandeep", "Rajesh", "Ramesh"]
// console.log(names.toString()); // convert in string
// console.log(names.join("-")) // join string or object
// console.log(names.indexOf("Sandeep")) // find index of object
// console.log(names.lastIndexOf("Ramesh")) // Find index of last elements
// console.log(names.includes("Ramesh")) // check available or not - true & False

//sorting 
// const names = ["Sandeep", "Mandeep", "Anjali", "Rajesh", "Ramesh","amit"]
// names.sort();
// names.reverse();
// console.log(names)

// const arr = [10,11,12,14,56]
// const arr2 = [false, true, "jehanabad", "bihar",1014];
// // const arr1 = (arr.toString)
// arr2.sort()
// console.log(arr2)

// const k = [11,10,4,85,56,12]
// k.sort((a,b)=>a-b); // by using sort in ascending
// k.sort((a,b)=>b-a); // by using sort in decending

// console.log(k)
// const a = [11,12,5,26,358,856,[55,[41,26],4],565,58,[14,15,74]]
// const arr = a.flat(Infinity)
// // console.log(a[8])
// console.log(arr)