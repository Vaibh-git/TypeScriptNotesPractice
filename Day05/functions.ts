function statements(age : number):void{
       
    if(age>=18 && age<=25){

        console.log(age,"Eligible to Vote");
    }
    else if(age>25 && age<50){

        console.log(age,"Eligible for Poilicy and Vote");
    }
    else if(age >50){

        console.log(age,"Eligible to Vote");
    }
    else
        console.log(age,"Not Eligible to Vote !!")
}
statements(18);
statements(19);
statements(26);
statements(59);
statements(17);