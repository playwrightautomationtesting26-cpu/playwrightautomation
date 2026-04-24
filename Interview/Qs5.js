/* Is JavaScript Asynchronous? Prove with an example. */

console.log("Hi I am 1st program");
console.log("Hi I am 2nd program");
console.log("Hi I am 3rd program");
console.log("Hi I am 4th program");


setTimeout(function(){
    console.log("Hi I am 5th program")
},2000)
console.log("Hi I am 6th program");