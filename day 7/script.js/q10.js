function productOddNumbers() {
    let product = 1;
    let series = [];
    for (let i = 1; i <= 15; i += 2) {
        product *= i;
        series.push(i);
    }
    alert("Product of odd numbers from 1 to 15 = " + product + "\n(Odd numbers: " + series.join(" × ") + " = " + product + ")");
}