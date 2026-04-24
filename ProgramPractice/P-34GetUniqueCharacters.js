/*
50. Get Unique Characters from a String in JavaScript?
The uniqueCharacters function takes a string as input and finds unique characters.
 It initializes an empty array, uniqueChars, and iterates through the string.
  If a character is not already in uniqueChars, it adds it.
 Finally, it joins the unique characters into a string and returns the string.
*/
function uniqueCharacters(str) {
    const uniqueChars = [];
    for (let i = 0; i < str.length; i++) {
        if (!uniqueChars.includes(str[i])) {
            uniqueChars.push(str[i]);
        }
    }
    return uniqueChars.join('');
}

console.log(uniqueCharacters("geeksforgeeks gfdfgfdfdhgfd"));