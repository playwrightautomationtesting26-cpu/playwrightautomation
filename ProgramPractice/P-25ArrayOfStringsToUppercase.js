/*
35. Convert an Array of Strings to Uppercase in JavaScript?
The toUpperCaseArray() function takes an array of strings as input. 
It creates a new array and converts each string to uppercase using a loop.
 The uppercase strings are stored in the new array, which is returned. 
The console logs prints the result for the input ['g', 'f', 'g'].

*/

function toUpperCaseArray(arr) 
{
  const upperCaseArray = [];
  for (let i = 0; i < arr.length; i++) 
  {
    upperCaseArray[i] = arr[i].toUpperCase();
  }
  return upperCaseArray;
}

console.log(toUpperCaseArray(['g', 'f', 'g']));