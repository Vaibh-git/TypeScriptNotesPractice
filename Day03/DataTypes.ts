/* Primitive Data Types in TypeScript
number 
String
boolean 
null 
undefined
any
union data types
void
 */

let num: number = 23;
console.log(num); // Output: 23

let str : string = "Vaibhav";
console.log(str); // Output: Vaibhav

let str1: string = 'Balki';
console.log(str1); // Output: Balki

let str2: string = `Home Town ${str} ${str1}`;
console.log(str2); // Output: Home Town Vaibhav Balki

let isVaibhav : boolean = true;
console.log(isVaibhav); // Output: true
    
let isBalki : boolean = false;

console.log("Balki hai kya ",isBalki); // Output: false

console.log("Vaibhav hai kya ",isVaibhav); // Output: true

let num1: null = null;
console.log(num1); // Output: null

let num2: undefined = undefined;
console.log(num2); // Output: undefined

let globalVar: any = "Vaibhav";
console.log(globalVar); // Output: Vaibhav

globalVar = 42;
console.log(globalVar); // Output: 42

globalVar = true;
console.log(globalVar); // Output: true 



let id: number | string | boolean ;

id = 10;
console.log(id); // Output: 10

id = "Vaibhav";
console.log(id); // Output: Vaibhav

id = true;
console.log(id); // Output: true

function message(): void 
{
    console.log("Hello, World!");
}

function add(a: number, b: number): number
{
    console.log("Adding two numbers");
    console.log(a + b);
    return a + b;
}
add(5, 10); // Output: Adding two numbers 15

function greet(name :string) : string
{
    return `Hello, ${name}!`;
}
greet("Vaibhav"); // Output: Hello, Vaibhav  