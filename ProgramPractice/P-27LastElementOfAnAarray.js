/*
37. Get the last element of an array in JavaScript?
The function lastElement() takes an array arr as input and returns its last element. 
It does this by accessing the element at the index "arr.length - 1", which shows the last position in the array. 
The console logs prints the last element of the array [6, 2, 9, 5] which is 5.
*/

function lastElement(arr) 
{
  return arr[arr.length - 1];
}

console.log(lastElement([6, 2, 9, 5]));

/*
38. Remove falsy Values from an array in JavaScript?
The falsy values in JavaScript are values which are false, 0, "" (empty string), null, undefined, and NaN.
The removeFalsyValues() function takes an array and filters out falsy values (0, false, '').
 It creates an empty array answer[], then iterates through the input array. If an element is truthy, it adds it to answer[]. 
Then, it returns the array of truthy values
*/

function removeFalsyValues(arr) {
    const answer = []; 
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]) {
            answer[answer.length] = arr[i]; 
        }
    }
    return answer;
}

console.log(removeFalsyValues([0, 5, false, 6, '', 7]));