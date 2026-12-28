/* function function_scope()

{
    if (true) 

    {
        var x = 10;
        let y = 20;
        const z = 30;
    }
    console.log(x); // Accessible due to function scope
    // console.log(y); // Error: y is not defined (block scope)
    // console.log(z); // Error: z is not defined (block scope)
} */

function block_scope() {
    if (true) {
        var x = 10; // Function-scoped variable
        let y = 20; // Block-scoped variable
        const z = 30; // Block-scoped constant
        console.log(x); // Accessible within the block
        console.log(y); // Accessible within the block
        console.log(z); // Accessible within the block
    }
    console.log(x); // Accessible due to function scope
    // console.log(y); // Error: y is not defined (block scope)
    // console.log(z); // Error: z is not defined (block scope)
}

block_scope();