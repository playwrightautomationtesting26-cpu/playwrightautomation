
let s = 'Welcome';

let ss = new String();

// CharAt()
console.log(s.charAt(2)); // l

console.log(s.concat(' to JavaScript .............')); // Welcome to JavaScript .............
console.log(s.concat(' to JavaScript ').concat('programming'));  // Welcome to JavaScript programming

//replace
s = 'Welcome to JavaScript';
console.log(s.replace('Welcome to JavaScript', 'Welcome to JavaScript Automation')) // Welcome to JavaScript Automation

//substring
let st = 'Welcome';
console.log(st.substring(0,3));

// toLowerCase & toUpperCase
console.log(st.toLowerCase());
console.log(st.toUpperCase())

//split
let str = 'Welcome to JavaScript';
let arr = str.split(" ");
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);