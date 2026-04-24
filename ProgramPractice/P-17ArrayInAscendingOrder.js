/*
24. Write a Program to sort an array in Ascending Order in JavaScript?
The sortArray function sorts an array in ascending order using a nested loop. 
It compares each element with the others and swaps them if they are out of order. After iterating through the array, 
it returns the sorted array. For example, [5, 3, 8, 1] becomes [1, 3, 5, 8].
*/

function sortArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) {
                // swap the elements
                let temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }
    return arr;
}

console.log(sortArray([5, 3, 8, 1]));