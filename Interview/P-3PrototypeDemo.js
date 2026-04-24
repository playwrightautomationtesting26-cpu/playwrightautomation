

class Employee {
    constructor(eid, ename) {
        this.eid = eid;
        this.ename = ename;
    }
}

Employee.prototype.sal = '40990';

Employee.prototype.display = function () {
    console.log(this.eid, this.ename, this.sal)
}

empobj = new Employee('010', 'Amit');
empobj.display();

empobj2 = new Employee('011', 'Amitava');
empobj2.display();