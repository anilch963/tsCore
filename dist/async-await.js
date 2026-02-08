"use strict";
// Async/Await and Promises in TypeScript
// Promises
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.5) {
                resolve("Data fetched successfully");
            }
            else {
                reject(new Error("Failed to fetch data"));
            }
        }, 1000);
    });
}
// Using Promises
fetchData()
    .then(data => console.log("Promise result:", data))
    .catch(error => console.error("Promise error:", error.message));
// Async/Await
async function asyncFetchData() {
    try {
        let data = await fetchData();
        console.log("Async result:", data);
    }
    catch (error) {
        console.error("Async error:", error.message);
    }
}
asyncFetchData();
// Async function returning Promise
async function processData() {
    await delay(500);
    return 42;
}
async function main() {
    let result = await processData();
    console.log("Processed result:", result);
}
main();
// Parallel execution
async function parallelTasks() {
    let [result1, result2] = await Promise.all([
        processData(),
        fetchData()
    ]);
    console.log("Parallel results:", result1, result2);
}
parallelTasks();
// Error handling
async function riskyOperation() {
    throw new Error("Something went wrong");
}
async function handleErrors() {
    try {
        await riskyOperation();
    }
    catch (error) {
        console.log("Caught error:", error.message);
    }
}
handleErrors();
// Promise.allSettled
async function handleMultiplePromises() {
    let promises = [
        Promise.resolve("Success 1"),
        Promise.reject("Error 1"),
        Promise.resolve("Success 2")
    ];
    let results = await Promise.allSettled(promises);
    results.forEach((result, index) => {
        if (result.status === "fulfilled") {
            console.log(`Promise ${index} fulfilled:`, result.value);
        }
        else {
            console.log(`Promise ${index} rejected:`, result.reason);
        }
    });
}
handleMultiplePromises();
