

class Employee
{
    constructor(eid, ename)
    {
        this.eid = eid;
        this.ename = ename;
    }
}

Employee.prototype.sal = '40990';

empobj = new Employee('010','Amit');
console.log(empobj.eid, empobj.ename, empobj.sal)

empobj2 = new Employee('011','Amitava');
console.log(empobj2.eid, empobj2.ename, empobj2.sal)