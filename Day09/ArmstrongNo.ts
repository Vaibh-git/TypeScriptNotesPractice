function ArmStrongNo(n:number):void{

    let sum=0;
    let temp:number= n;

     while(n>0){

        let rem = n%10;
        sum = sum + rem*rem*rem;
        n=Math.floor(n/10);

     }
     if(temp == sum ){

        console.log(temp,"Is a ARMSTRONG NUMBER")
     }
     else
        console.log(temp,"Is not a ARMSTRONG NUMBER")

}
ArmStrongNo(154)