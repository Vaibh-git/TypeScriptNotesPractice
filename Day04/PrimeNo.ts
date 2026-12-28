
function primeCheck(num: number): void {
    let isPrime: boolean = true;

    if (num <= 1) {
        isPrime = false;
    } 
    else {
        for (let i: number = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        console.log(num + " is a Prime Number");
    } else {
        console.log(num + " is Not a Prime Number");
    }
}

primeCheck(7);
primeCheck(10);
primeCheck(13);
