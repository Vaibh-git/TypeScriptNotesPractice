
function strReverse(str:string):string
{
    let rev:string = "";

    for(let i:number = str.length-1;i>=0;i--)
    {
        
        rev = rev + str[i];
       
    }
     return(rev);
}
console.log(strReverse("Vaibhav Ramdas Balki"));