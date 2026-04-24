/*
33. Find the Longest Word in a String in JavaScript?
This code finds the longest word in a given string.
 It splits the string into an array of words, then iterates through the array. For each word, 
 it checks if its length is greater than the current longest word, 
if yes then it updating the longest word accordingly. Finally, it returns the longest word.
*/

function longestWord(str) {
    //str is split into an array of words using the split method.
    const words = str.split(' ');
    let longest = '';

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}

console.log(longestWord('GeeksForGeeks is great'));