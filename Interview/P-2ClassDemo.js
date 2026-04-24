class Student
{
    setDetails(sid,sname,grade)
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

let std = new Student();
std.setDetails('101', 'Amit', 'A');
std.getDisplay();