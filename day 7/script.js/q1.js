function areaOfCircle() {
    let r = parseFloat(prompt("Enter Radius of Circle:"));
    let area = (22.0 / 7) * r * r;
    alert("Area of Circle with Radius " + r.toFixed(4) + " is " + area.toFixed(4));
}