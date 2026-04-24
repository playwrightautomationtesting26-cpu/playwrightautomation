/*
31. Check if a String Contains Another String in JavaScript?
The containsSubstring function checks if a substring exists within a given string.
 It uses indexOf to search for the substring inside the string. If found, it returns true otherwise, it returns false. 
In the code, it finds "For" in "GeeksForGeeks."
*/

function containsSubstring(str, substring) {
//searches for the substring within str
return str.indexOf(substring) !== -1;
}

console.log(containsSubstring('GeeksForGeeks', 'FG'));