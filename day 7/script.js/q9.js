function sumEvenNumbers() {
    let sum = 0;
    let series = [];
    for (let i = 2; i <= 30; i += 2) {
        sum += i;
        series.push(i);
    }
    alert("Sum of even numbers from 2 to 30 = " + sum + "\n(Even numbers: " + series.join(" + ") + " = " + sum + ")");
}