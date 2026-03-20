// An event loop in JavaScript is a key part of how JavaScript handles asynchronous operations. It allows non-blocking behavior by offloading operations like I/O tasks (e.g., network requests or file reading) to the event queue, while the main execution thread keeps running.

console.log("Start");

setTimeout(() => {
    console.log("This is from setTimeout (after 0ms)");
}, 0);

Promise.resolve().then(() => {
    console.log("This is from Promise");
});

console.log("End");
