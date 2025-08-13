function fibonacciSequence() {
    let n = parseInt(prompt("How many Fibonacci terms?"));
    let f1 = 1, f2 = 1;
    let series = [f1, f2];
    for (let i = 3; i <= n; i++) {
        let f = f1 + f2;
        series.push(f);
        f1 = f2;
        f2 = f;
    }
    alert(series.join(" "));
}