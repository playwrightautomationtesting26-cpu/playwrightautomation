/*
36. Write a Program to reverse an array in JavaScript?
The reverseArray function takes an array arr as input and creates a new empty array called reversed[]. 
It then loops through arr backwards, pushing each element into reversed. 
Finally it returns the reversed array as output.
*/

function reverseArray(arr) 
{
  const reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) 
  {
    reversed.push(arr[i]);
  }
  return reversed;
}

console.log(reverseArray([5, 6, 7, 8]));