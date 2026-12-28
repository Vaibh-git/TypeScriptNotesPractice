/* function ReverseNumber(n:number):void{
    let rev = 0;
    while(n != 0){

        rev = rev*10 + n%10;
        n= Math.floor(n/10);
    }
    console.log(rev);
}
ReverseNumber(12345678); */

/* function ReverseNo(n:number):void{

    let rev =0;
    while(n != 0){

        rev = rev*10 + (n /10);
        n=parseInt((n/10).toString());
        console.log(rev);

    }
}
ReverseNo(123);

 */

function ReverseNo(n:number):void{

    let rev =0 ;

    while(n != 0){

        rev = rev *10 + n%10;

        n=(n-n%10)/10;
    }
    console.log(rev);
}
ReverseNo(1234);