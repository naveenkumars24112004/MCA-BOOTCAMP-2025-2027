function averageArray() {
    let n = parseInt(prompt("Enter how many numbers:"));
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += parseFloat(prompt("Enter number " + i + ":"));
    }
    let avg = sum / n;
    alert("Average of the numbers: " + avg.toFixed(2));
}