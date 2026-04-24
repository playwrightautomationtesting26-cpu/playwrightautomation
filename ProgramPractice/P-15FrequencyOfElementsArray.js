/*
20. Write a Program to print the frequency of elements in an array?
The frequency function counts how many times each number appears in an array. 
It creates an empty object freq, iterates through the array, 
and either increments the count for existing numbers or adds new numbers with a count of 1. 
Finally, it returns the freq object with the counts.
*/

function frequency(arr) {
    const freq = {};
    for (let i = 0; i < arr.length; i++) {
        if (freq[arr[i]]) {
            freq[arr[i]] += 1;
        } else {
            freq[arr[i]] = 1;
        }
    }
    return freq;
}

console.log(frequency([1, 1, 2, 3, 3, 4]));

