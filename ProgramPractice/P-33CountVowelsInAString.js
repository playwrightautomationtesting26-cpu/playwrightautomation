/*
49. Count Vowels in a String in JavaScript?
The countVowels function counts the number of vowels in a given string. 
It initializes a count variable as 0 and iterates through each character of the string. 
If a character is found in the vowels string (which includes both lowercase and uppercase vowels), 
it increments the count variable. Atlast, it returns the total count.
*/

function countVowels(str) {
    let count = 0;
    // Include both lowercase and uppercase vowels
    const vowels = 'aeiouAEIOU'; 
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("hello geek"));