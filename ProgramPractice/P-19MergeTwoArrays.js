/*
26. Write a Program to merge two arrays in JavaScript?
The mergeArrays function combines two arrays, arr1 and arr2, by using the concat method, 
which adds all elements of arr2 to the end of arr1. The function returns the merged array. 
In the given code [5, 6] and [7, 8] combine to form [5, 6, 7, 8].
*/

function mergeArrays(arr1, arr2) {
    // this method merges all the elements 
    // of arr2 at the end of arr1.
    return arr1.concat(arr2);
}

console.log(mergeArrays([5, 6], [7, 8]));

/*
27. Find the Intersection of Two Arrays in JavaScript?
In the given code set is used to store a unique values from arr2 
then filter checks each element in arr1 to see if it is also exist in the set and keeping only those that matches. 
The output is an array of common elements from both arr1 and arr2.
*/

function arrayIntersection(arr1, arr2) 
{
  const set2 = new Set(arr2); 
  return arr1.filter(value => set2.has(value));
}

console.log(arrayIntersection([5, 6, 7], [6, 7,8 ]));