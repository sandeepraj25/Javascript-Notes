//function
// function greeting(){
//     console.log("Sandeep is Good Boy")
// }
// greeting();
// function addnumber(num1,num2){
//     const sum = num1+num2;
//     console.log(sum)
// }
// addnumber(1,8)
// //if i again i want to add another number so add just this only line
// addnumber(19,23)
//if i want to add three number but only 2 no is given as function
// function addnumber(num1,num2=0,num3=0){
//     const sum = num1+num2+num3;
//     console.log(sum)
// }
// addnumber(150,112)
// addnumber(115,8852,569)

//Rest operator is powerful operator its handly infinity number of sum 
// function addnumber(...num){
// let sum = 0;
// for(let n of num){
//     sum+=n;
// }
// console.log(sum);
// }
// addnumber(100,233);
// addnumber(456,26,898);
// addnumber(124489,44889,456)
// addnumber(100,45,59,165,49,569,6569,565,9,65,65,965,65,96,59,5654654,64,645,64,6,6,4,6656,6,865859,65)

//difference between spread operator and rest operator 
// const arr =[10,20,2,0,2,3]
// // const [first,second,...num]= arr //rest operator
// const arr2 =[25,6,3,59,6]
// // console.log(first,second,num) //rest operator
// // const ans =[arr,arr2];  spread operator
// console.log(ans);

//SECOND WAY FOR CALL FUNCTION
// const addnumber = function(num1,num2){
//    return num1+num2;
// }
// console.log(addnumber(5,8))

// THIRD WAY FOR CALL FUNCTION
//ARROW FUNCTION GIVEN BELOW
// ()=>{   

// }

// let arr=[10,5,5,62,8,31,6];
// arr.sort((a,b)=>a-b);
// console.log(arr);
// const addnumber =(num1,num2) => num1+num2;
// console.log(addnumber(4,9));

// const square = num=> num*num;
// console.log(square(8))


//Next Function Type- IIFE (Immediately Invoked Function Expression)
// (function greeting(){
// console.log("Hello Sandeep")
// })();
// (()=>{
//     console.log("Sandeep is Good Boy ")
// })()

//callback Function 

//suppose blinkit merged
function blinkitOrderPlaced(){
    console.log("we have started packing your Order")
}

function ZomatatoOrderPlaced(){
    console.log("we have started preparing your Food");
}
function payment(amount,callback){
    console.log(`${amount} payment is initilized`);
    console.log("payment is received");
    callback();
}
payment(500,ZomatatoOrderPlaced)
payment(300,blinkitOrderPlaced)