function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}
function primeNumbers() {
    let n = parseInt(prompt("How many Prime numbers?"));
    let count = 0, num = 2, primes = [];
    while (count < n) {
        if (isPrime(num)) {
            primes.push(num);
            count++;
        }
        num++;
    }
    alert(primes.join(" "));
}