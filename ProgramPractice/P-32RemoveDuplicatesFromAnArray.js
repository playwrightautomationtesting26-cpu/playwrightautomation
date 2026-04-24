/*
48. Remove Duplicates from an Array in JavaScript?
The removeDuplicates function takes an array arr as input and creates a new array "uniqueArray" . 
It iterates through arr and checking if each element is already in uniqueArray or not. If not, 
it adds the element in uniqueArray.
 Finally, it returns uniqueArray which contains only unique values from the original array.
*/
function removeDuplicates(arr) 
{
  const uniqueArray = [];
  for (let i = 0; i < arr.length; i++) 
  {
      if (!uniqueArray.includes(arr[i]))
      {
          uniqueArray.push(arr[i]);
      }
  }
  return uniqueArray;
}

console.log(removeDuplicates([5, 2, 5, 6, 6, 7]));