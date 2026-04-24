class Student 
{
    constructor()
    {
        let name, marks;

    }


    getName()
    {
        return this.name;
    }
    setName(name)
    {
        this.name = name;
    }

    getmarks()
    {
        return this.marks;
    }
    setmarks(marks)
    {
        this.marks = marks;
    }
}
    
let stud = new Student()
stud.setName('Amit');
stud.setmarks('100');

console.log(stud.getName(), stud.getmarks());