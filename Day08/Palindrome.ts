function Palindrome(str:string):void{

    let rev:string = "";
    str = str.toLocaleLowerCase();

    for(let i=str.length-1;i>=0;i--){

          rev = rev + str[i];

    }

    rev = str.toLocaleLowerCase();

    if(rev==str){
        
        console.log(str," Is a Palindrome");
    }
    else
        console.log(str," Is not a Palindrome");
}
Palindrome("ABBa");
