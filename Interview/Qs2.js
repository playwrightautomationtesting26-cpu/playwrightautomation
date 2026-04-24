/* What are anonymous functions in JavaScript? Define their syntax and implementation. */

function sayHello() {
    return "Hello, I am the world";
}

const helloMessage = sayHello();
console.log(helloMessage); // Hello, I am the world

const greet = function(name){
    return "Hello I am " + name;
}

console.log(greet);
