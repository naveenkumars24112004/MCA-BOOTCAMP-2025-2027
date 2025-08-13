function fahrenheitToCelsius() {
    let F = parseFloat(prompt("Enter temperature in Fahrenheit:"));
    let C = (5 / 9) * (F - 32);
    alert(F.toFixed(6) + " deg F is " + C.toFixed(6) + " deg C");
}