let employee =
{
    empname : "Amit",
    empid : 1023,
    job: "Engineer",
    basicsal: "50000",
    bonus: function()
    {
        return ((this.basicsal * 10)/100);
    }

};


console.log(employee["empid"]);
console.log(employee.empid);
console.log(employee.bonus());