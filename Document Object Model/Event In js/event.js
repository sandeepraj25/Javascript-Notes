// Event in js which is used to - mouse click, text change, colour change and eventlistener

// this event listener is not good practice for multiple action perform due to override code
// const element = document.getElementById("first");
// element.onclick = function handleclick(){
//     element.textContent = "Sandeep is Students of CSE"
// }

// best practice use this event listerner for multiple action together
// const element = document.getElementById("first");
// const element2 = document.getElementById("second");

// element.addEventListener('click',()=>{
//     element.textContent= "Sandeep is Students of CSE";
//     element,element2.style.backgroundColor =("yellow")
//     element,element2.style.color= ("black")
// }) 

// these are the events in js following below

// onchange	An HTML element has been changed
// click	The user clicks an HTML element
// mouseover	The user moves the mouse over an HTML element
// mouseleave	The user moves the mouse away from an HTML element
// onkeydown	The user pushes a keyboard key
// onload	The browser has finished loading the page

// const child1 = document.getElementById("child1");
// child1.addEventListener('click',()=>{
//     child1.textContent ="This is First";
// })

// now i am going to multiple function click work on same type of code
// const parent = document.getElementById("parent");
// console.log(parent.children);

// for (let child of parent.children) {
//     console.log(child);
//     child.addEventListener('click', () => {
//         child.textContent = "This is my Clicked";
//     })
// }

const grandparent= document.getElementById("grandparent")
grandparent.addEventListener('click',(e)=>{
    // console.log(e);
    console.log(e.target);
    // console.log("grandparent is clicked")
})

// const parent= document.getElementById("parent")
// parent.addEventListener('click',(e)=>{
//     // console.log(e);
//     // console.log("parent is clicked")
// })

// const child = document.getElementById("child")
// child.addEventListener('click',(e)=>{
//     // console.log(e);
//     // e.stopPropagation();
//     // console.log("child is clicked")
// })
// three type of phase
//1. capture phase
//2. target phase
//3. bubbling phase