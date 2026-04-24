let textele =
{
    "employees":
    [
        {
            "firstName": 'Amit',
            "lastName": 'Roy'
        },
        {
            "firstName": 'Sumit',
            "lastName": 'Das'
        },
        {
            "firstName": 'Ram',
            "lastName": 'Roy'
        }

    ],
}

let jsonobj = JSON.parse(textele);
console.log(jsonobj.employees["firstName"]);
//console.log(jsonobj.employees[1].firstName);
//console.log(jsonobj.employees["firstName"]+ " "+ jsonobj.employees["lastName"]);