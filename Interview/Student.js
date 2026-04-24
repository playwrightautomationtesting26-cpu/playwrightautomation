// import the Person class
import person from "./Person.js";

//Define the child class that inherits from Person
class Student extends person{
    constructor(name, age, grade){
        //call the parent class constu=ructor using super
        super(name,age);
        this.grade = grade;
    }

    //method to get the Student details
    getStudentDetails(){
        //call the parent classs method
        const parentDetails = super.getDetails();
        return `${parentDetails}, Grade: ${this.grade}`
    }
}


export default Student;