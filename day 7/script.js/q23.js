function numericPyramid() {
    let n = parseInt(prompt("Enter Number of Lines:"));
    let pattern = "";
    for (let i = 1; i <= n; i++) {
        pattern += " ".repeat(n - i);
        for (let j = i; j < i + i; j++) pattern += j;
        for (let j = i + i - 2; j >= i; j--) pattern += j;
        pattern += "\n";
    }
    alert(pattern);
}