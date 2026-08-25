
//let a:number = 10;
//a = 20;
//console.log(a);

let a:number|string =10;
a = "vaibhav";
console.log(a);

let b: any = 10;
b = "vaibhav";
b = false;
console.log(b);

//Union
//typescript -> javascript -> execution

//compile = tsc
//execute = tsx

// npx tsc test1.ts
// npx tsx test1.ts


function add(a:number, b:number): number{
    let c:number = a + b;
    return c;
}
console.log(add(10,20));

interface Student{
    name : String;
    age ?: number;
}

let student:Student = {
    "name": "vaibhav"

}

//Tuple
//fixed size array= values we have to provide what all values we can have
let arr: [number, string] = [10,"vaibhav"];

//number, string
//array

//union
//typescript -> javascript -> execution

// compile =tsc
//execute = tsx

