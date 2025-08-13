function cumulativeProduct() {
    let n = parseInt(prompt("Enter how many numbers:"));
    let product = 1;
    for (let i = 1; i <= n; i++) {
        let num = parseFloat(prompt("Enter number " + i + ":"));
        product *= num;
    }
    alert("Cumulative Total = " + product);
}