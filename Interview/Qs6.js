/*  What are callback functions in JavaScript? */

const { rejects } = require("assert");
const { resolve } = require("path");
const { compileFunction } = require("vm");

/*  A callback function is a function that is passed as an argument to another existing function 
    and is executed after some opeartion has beeen completed.

    Callbacks are often used for asynchronous opeartions.


What are promises in JavaScript? Explain the difference between callback functions and promises with an example.


*/

function fetchData(callback) {
    //Fetch data from server  ---Promise = resolve, pending, rejects
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Data fetched!");
            const data = "Sample data";
            //rejects("am reject")
            resolve(data)
        }, 2000);
    });
}


fetchData().then(function (data) {
    console.log("Processing:" + data);
})

//OR
const data = await fetchData();
console.log("processing " + data)