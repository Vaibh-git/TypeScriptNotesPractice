function MultipleCheck(n:number):void{

    if(n%7 == 0){

        console.log(n,"Multiple of 7"); 
    }
    else if(n%9 ==0){

        console.log(n,"Multiple of 9");
    }
    else
        console.log(n,"Not Multiple of any");

}
MultipleCheck(123);
MultipleCheck(134);
MultipleCheck(93);
MultipleCheck(35);
MultipleCheck(81);