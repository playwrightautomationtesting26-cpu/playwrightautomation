class Student
{
    setDetails()
    {
        this.sid = 101;
        this.sname = 'Amit';
        this.grade = 'A';
    }

    getDisplay()
    {
         console.log(this.sid, this.sname, this.grade );
    }
}

let std = new Student();
std.setDetails();
std.getDisplay();