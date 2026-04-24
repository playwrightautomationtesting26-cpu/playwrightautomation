/* What is the difference between var, const, and let? Explain with an example. */


//var is function scoped or globally scoped and can be re-decalred and updated
// function varExample(){
//     var x =1;
//     if(true)
//     {
//        var x=2;
//        console.log(x); //2
//     }
//     console.log(x); //2
// }

// varExample()


//let is block scoped can be updated but not re-decalred within the same scope 
// function letExample2(){
//     let x =1;
//     if(true)
//     {
//        let x=2;
//        y = 3;
//        console.log(x); //2
//     }
//     console.log(x); //1
//     console.log(y); //3 
// }

// letExample2()

// //const is block scoped can't be updated or re-decalred

function constExample3(){
    const x =1;
    if(true)
    {
       let x=2;
       console.log(x); //2
    }
    x =3;
    console.log(x); //error
 
}
constExample3()

/*    x =3;
      ^

TypeError: Assignment to constant variable.
// */