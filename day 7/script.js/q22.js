function rightTriangle() {
    let n = parseInt(prompt("How many Lines?"));
    let pattern = "";
    for (let i = 1; i <= n; i++) {
        pattern += " ".repeat(n - i) + "*".repeat(i) + "\n";
    }
    alert(pattern);
}