function totalAndAverage() {
    let m1 = parseFloat(prompt("Enter Mark 1:"));
    let m2 = parseFloat(prompt("Enter Mark 2:"));
    let m3 = parseFloat(prompt("Enter Mark 3:"));
    let total = m1 + m2 + m3;
    let avg = total / 3.0;
    alert("Total Marks = " + total + "\nAverage Marks = " + avg.toFixed(1));
}