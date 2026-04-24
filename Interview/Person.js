/* Create an inheritance relationship between a parent and child class. 
Invoke the parent constructor from the child class. Create main.js to call parent class methods from a child class object.
*/

//Define the parent class
class person {
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
  
    //method to get the person's details
    getDetails(){
        return `name : ${this.name}, Age: ${this.age}`;
    }
}

export default person;