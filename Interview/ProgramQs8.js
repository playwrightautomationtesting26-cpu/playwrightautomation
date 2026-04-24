/* A classic programming interview question that involves using array methods (filter, map, reduce), and JavaScript objects.  */
/* Create an array of objects representing students with their name and scores and get the below result with optimized solution.
        1. Filter out students who passed in the exam with score more than 36
        2. Update passed students name to uppercase
        3. Total score of all passing students.
*/

const students = [
    {name: 'Alice', score: '25' },
    {name: 'Bob', score: '55' },
    {name: 'Charlie', score: '65' },
    {name: 'David', score: '35' },
    {name: 'Eve', score: '75' }
];


const passedStudents = students.filter(student=>student.score>=36);
console.log(passedStudents);


const nameUppercase = passedStudents.map(student=>student.name.toUpperCase());
console.log(nameUppercase);

const totalScore = passedStudents.reduce(function(sum,student){
    sum=sum+(student.score); 
    return sum;
},0);
console.log(totalScore);


var totalscorecal = passedStudents.reduce((acc, student) => acc + student.score, 0);
console.log(totalscorecal);
