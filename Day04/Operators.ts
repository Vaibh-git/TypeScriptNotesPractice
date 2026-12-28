//Operators

//Arithmetic Operators

let a:number = 10 ,b:number = 5;

console.log("Addition of a and b is ",a+b); // Output: 15

console.log("Subtraction of a and b is ",a-b); // Output: 5

console.log("Multiplication of a and b is ",a*b); // Output: 50

console.log("Division of a and b is ",a/b); // Output: 2

console.log("Modulus of a and b is ",a%b); // Output: 0

console.log("Increment of a is ",++a); // Output: 11

console.log("Decrement of b is ",--b); // Output: 4



//Comparison Operators

let x1:number= 10 ,y:number = 20;

console.log("Is x equal to y ? ",x1==y); // Output: false

console.log("Decrement of b is ",--b); // Output: 4

console.log("Is x not equal to y ? ",x1!=y); // Output: true

console.log("Is x greater than y ? ",x1>y); // Output: false

console.log("Is x less than y ? ",x1<y); // Output: true

console.log("Is x greater than or equal to y ? ",x1>=y); // Output: false

console.log("Is x less than or equal to y ? ",x1<=y); // Output: true

//Logical Operators

let p:boolean = true ,q:boolean = false;

console.log("Logical AND of p and q is ",p && q); // Output: false

console.log("Logical OR of p and q is ",p || q); // Output: true

console.log("Logical NOT of p is ",!p); // Output: false            

//Strict Equality Operators

let m1:number = 10 ,n1:string = "10";

//console.log("Is m strictly equal to n ? ",m1===n1); // Output: false

//Increament or Decrement Operators

let c:number  = 10 ;

console.log("Pre Increment of c is ",++c); // Output: 11
console.log("Post Increment of c is ",c++); // Output: 11
console.log("Pre Decrement of c is ",--c); // Output: 10
console.log("Post Decrement of c is ",c--); // Output: 10

//When stored in a variable, the value of the variable will be the value before the increment or decrement operation for post-increment and post-decrement, and the value after the operation for pre-increment and pre-decrement.

let d:number = c++;
console.log("Value of d is ",d); // Output: 11  
d = c++;
console.log("Value of d is ",d); // Output: 10
d=--c;
console.log("Value of d is ",d); // Output: 9
d=c--;
console.log("Value of d is ",d); // Output: 9   
