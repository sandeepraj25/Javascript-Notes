//convert object in to json formate

// const obj1 = {
//  name: "sandeep",
//  age: 20,
//  address:"Rohini sector 20, Delhi",

// }
// const jsonformat = JSON.stringify(obj1)
// console.log(jsonformat)

// Create JSON File 

const jsonData = `{
    "Name": "Sandeep",
    "Address": "Rohini, sector -20",
    "Age": 20
  }`;

  
  // convert this json in java script object use this below code
const jsobject = JSON.parse(jsonData);
console.log(jsobject);
// if server no found, or no internet , show error page




