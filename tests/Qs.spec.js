const{test,expect} = require('@playwright/test');
/* Can a JavaScript object hold a function as a property? Explain with an example. */
const person = {
    name: 'John',
    age: 30,
    greet : function(){
        console.log("Hello I am " + this.name);
        console.log("Hello I am " + this.age);
    }
}
person.name;
person.greet(); // Hello I am  John //Hello I am  30












