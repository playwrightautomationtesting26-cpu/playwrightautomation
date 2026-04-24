class Student
{
    constructor(sid,sname,grade)
    {
        this.sid = sid;
        this.sname = sname,
        this.grade = grade;
    }

    getDisplay()
    {
         console.log(this.sid, this.sname, this.grade );
    }
}

let std1 = new Student('101', 'Amit', 'A');
std1.getDisplay();
let std2 = new Student('102', 'Amitava', 'B');
std2.getDisplay();
let std3 = new Student('103', 'Sumit', 'C');
std3.getDisplay();
