

function student()
{
    this.name = 'Amit';
    this.gender = 'Male';
}

student.prototype.age = '35';
stu = new student();
//stu.age = '32';

console.log(stu.name, stu.gender, stu.age);

stu2 = new student();
console.log(stu2.name, stu2.gender, stu2.age);