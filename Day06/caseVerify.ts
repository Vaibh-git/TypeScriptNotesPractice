/* function CheckCases(ch:string):void{
    
    let a = ch.charCodeAt(0);
    
    if(a>=65 && a<=90){

       console.log(ch,"Upper Case");
    }
    else if (a>=97 && a<=122){

    console.log(ch,"Lower Case");
    }
    else if(a>=48 && a<=57){
        
        console.log(ch,"Number");
    }
    else
        console.log(ch,"Special Character");

}
CheckCases('A');
CheckCases('d');
CheckCases('3');
CheckCases('*');

 */

function allCharCheck(ch:string):void{

    for(let i=0;i<=ch.length -1;i++){

        let a=ch.charCodeAt(i);

        if(a>=65 && a<=90){

       console.log(ch[i],a,"Upper Case");
    }
    else if(a>=97 && a<=122){

    console.log(ch[i],a,"Lower Case");
    }
    else if(a>=48 && a<=57){
        
        console.log(ch[i],a,"Number");
    }
    else
        console.log(ch[i],a,"Special Character");
    }

}
allCharCheck("Va&9bHA5$");