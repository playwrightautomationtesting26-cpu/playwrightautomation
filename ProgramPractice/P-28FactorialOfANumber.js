/*
39. Calculate the factorial of a number using recursion in JavaScript?
The factorial function calculates the factorial of a given number n. If n is 0 or 1, it returns 1. 
Otherwise, it multiplies n by the factorial of n - 1, effectively reducing the problem recursively until it reaches the base case. 
console.log(factorial(4)) outputs 24.
*/

function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

console.log(factorial(4));