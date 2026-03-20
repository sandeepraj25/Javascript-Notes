// select by id name ------
// const temp = window.document.getElementById("first")
// console.dir(temp)
// temp.textContent="hello sandeep bhai kaise ho"
// temp.style.backgroundColor= "red"

//difference between innerHTML , innerText, innerContent
//Inner HTML
const temp = document.getElementById("first");
temp.innerHTML // they display all  elements including span like this-  This is My Boss \n <span style="display: none;">Sandeep Live in Delhi
temp.innerText // they show only ui & ux means - this is my boss
temp.textContent // they only show all text and ignore - tags like this- this is my boss   Sandeep Live in Delhi
















// 5 methods for select id
// 1. id
// 2. tag name = document.getElementsByTagName("li")
// 3. class name = document.getElementsByClassName("second")
// 4. queryselector = // document.querySelector("h1") or document.querySelector("#first") or document.querySelector(".first")
// 5. queryselector all = document.querySelectorAll("first")
 //  this is used to convert in array of object
 // const arr = [...listA]
// arr
