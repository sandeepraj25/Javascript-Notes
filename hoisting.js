//hoisting is the process of code execution context in two parts
// 1. memory allocation 
// 2. code execution
// code is executed line by line.
// a= undefined (a =10)
//  b= undefined (b=20)
//  addnumber = fncode // not memory allocated
//  sumresult1 = undefined
//  sumresult2 = undefined

// var a = 10;
// var b = 20;
// console.log(a)
// function addnumber(num1,num2){
//    var sum = num1 + num2;
//    return sum;
// }
// var sumresult1 = addnumber(a,b);
// var sumresult2 = addnumber(4,5);
// console.log(sumresult1,sumresult2);

//here this is another scenario 
//memory allocation
// a= <uninitialization>
// b = <uninitialization>
// Execution phase

// console.log(a) // CANNOT BE DISPLAY VALUEOF A because; a has no memory allocation it is called temporal dead zone
// let a= 10;
// const b = 20;
// function addnumber(a,b){
//       sum = a+b;
//      return sum;
// }
// console.log(addnumber(a,b))

let a = 10;
const b = 70;
const addnumber = function(num1,num2){
    const sum = num1 + num2;
    return sum;
}
const result= addnumber(a,b);
console.log(result)