class Student {
    static a = 10; // Static varible
    b = 20 // Non Static varible

    static m1() {
        console.log('This is m1 Static method.......')

    }

    m2() {
        console.log('This is m2 Non Static method.......')
    }

}
// 1.We can directly access Static variables and method using class name
console.log(Student.a);
Student.a = 100;
console.log(Student.a);
// console.log(Student.b);

Student.m1();
//Student.m2(); // TypeError: Student.m2 is not a function

// 2. We can access Non Static varibles & method using Object
let std = new Student();
console.log(std.b);
std.m2()