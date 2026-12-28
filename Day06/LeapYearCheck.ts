function LeapYear(year:number):void{

      if(year%400== 0 || year%4 ==0 && year%100 != 0){

        console.log(year,"Its a Leap Year");

      }
      else

        console.log(year,"Not a Leap Year");

}
LeapYear(2020);
LeapYear(2000);
LeapYear(2024);
LeapYear(2029);
LeapYear(1980);
LeapYear(1000);


