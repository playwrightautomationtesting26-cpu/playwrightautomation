/*
using split() method
The countChar() function counts how many times a specified character (char) appears in a string (str).
 It splits the string into an array using the character, then returns the length of the array (length-1), 
which gives the count of the character. The given code counts 'G' in 'GeeksForGeeks'.
*/


function countChar(str, char) 
{
  return str.split(char).length - 1;
}

console.log(countChar('GeeksForGeeks', 's'));

/* --------------------------------------------------###------------------------------------*/
/*Using a for loop
The countChar() function counts how many times a given character (char) appears in a given string (str). 
It initializes a counter (count) to zero, iterates through each character in the string, 
increments the counter when it finds a match and returns the total count.
*/

function countChar(str, char) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            count++;
        }
    }
    return count;
}

console.log(countChar('GeeksForGeeks', 'G'));