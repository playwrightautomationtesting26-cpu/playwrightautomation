//import the Student class
import Student from "./Student.js";

//create an object of Student class
const student = new Student('John Doe', 20, 'A');

//call the method to get the student details
console.log(student.getStudentDetails());  //Name: 'John Doe', Age: 20, Grade: 'A'