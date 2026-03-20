// // this is used for create new elements in js 
// // here we have create new elements h2 which is - "Sandeep is Good By"

// const newElement = document.createElement("h2");
// newElement.textContent = "Sandeep is Good Boy";
// newElement.id = "second";
// // console.log(newElement);

// // select elements which you have created above to display in web page ui & ux.
// const element = document.getElementById("first")
// // element.after(newElement)
// element.before(newElement);

// // this is created new element by name of holi and diwali
// const newElement2 = document.createElement("h1");
// newElement2.textContent = "Diwali is cooming soon 2024";
// newElement2.id = "third";
// // newElement2.className = "Diwali";
// // for create multiple class we use classlist here like this;
// newElement2.classList.add("diwali");
// newElement2.classList.add("Holi");
// // newElement2.classList.remove("diwali");

// // this parts for style our js code in textcontent
// newElement2.style.background = "yellow";
// newElement2.style.fontSize = "70px";
// newElement2.style.color ="black"
// newElement2.style.textAlign ="center"

// // element.before(newElement2)
// element.after(newElement2)
// element.before(newElement);
// console.log(newElement2);

// // create a list order
// const list = document.createElement("li");
// list.textContent = "Milk"

// const list2 = document.createElement("li");
// list2.textContent = "Butter"

// const list3 = document.createElement("li");
// list3.textContent ="Paneer"

// // display list order
// const unorderElement = document.getElementById("listing")
// unorderElement.append(list);
// unorderElement.append(list2);
// unorderElement.append(list3);

// unorderElement.prepend(list3);

// unorderElement.children[1].after(list3) // access using array by indexing


const arr = ["Milk", "Dahi", "Panner", "Halwa", "Green Vegetable", "Apple"]
const unorderElement = document.getElementById("listing");
const fragment = document.createDocumentFragment()

for(let food of arr){
    const list = document.createElement("li");
    list.textContent= food;
    // unorderElement.append(list); this is not better practice because its affect ui and ux
    fragment.append(list);
}
unorderElement.append(fragment)

// how to delete particular element in DOM 
// const s1 = document.getElementById("first")
// s1.remove();

const month = document.getElementById("ten");
const lister = document.createElement("li");
lister.textContent = "help";
month.insertAdjacentElement("beforeend",lister);