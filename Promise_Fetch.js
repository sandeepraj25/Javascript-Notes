// fetch("https://api.github.com/users")
//     .then((Response) => {
//         console.log(Response); // show display error
//         if (!Response.ok) { // show error
//             throw new Error("Data not Found"); // show error
//         }
//         return Response.json();
//     })
//     .then((data) => {
//         const parent = document.getElementById("first");

//         for (let i = 0; i < data.length; i++) {
//             const image = document.createElement('img');
//             image.src = data[i].avatar_url;
//             image.style.height = "140px";
//             image.style.width = "140px";

//             parent.append(image);

//         }
//     })
//     .catch((error) => {
//         const parent = document.getElementById("first");
//         parent.textContent = error.message;
//     });

// CREATE PROMISE 
const p1 = new Promise((resolve, reject) => {
    // resolve("hello");
    resolve({
        name: "sandeep",
        age: 20,
    });
})
p1.then((response) => {
    console.log(response);
}).catch((error) => {
    console.log(error);
})
