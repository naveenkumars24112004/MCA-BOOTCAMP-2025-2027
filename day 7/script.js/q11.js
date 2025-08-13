function factorialTable() {
    let n = parseInt(prompt("Enter the N value:"));
    let fact = 1;
    let output = "N   |   Factorial\n--------------------\n";
    for (let i = 1; i <= n; i++) {
        fact *= i;
        output += i + "  |   " + fact + "\n";
    }
    alert(output);
}