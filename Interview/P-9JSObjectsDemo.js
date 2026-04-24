let Person =
{
    firstname : "Amit",
    lastname : "Roy",
    age : 50,
    weight : 60
}

// Access Object Properties
console.log(Person["firstname"]); // Amit
console.log(Person.age);  // 50

// Add new property to the existing object
Person["height"] = 5.5;
console.log(Person.height);

// Update existing Properties
Person['weight']=65;
console.log(Person.weight);

// Remove the properties
delete Person['weight'];
console.log(Person.weight); // undefined

// for // in loop
for(let x in Person)
{
    //console.log(x); // Prints only property names
    //console.log(Person[x]); // Prints only values of properties
    console.log( x + ": " + Person[x]); // Prints property key and values combined
}
