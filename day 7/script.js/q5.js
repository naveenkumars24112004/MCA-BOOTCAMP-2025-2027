function sphereCalculations() {
    let r = parseFloat(prompt("Enter Radius of Sphere:"));
    let volume = (4 / 3) * Math.PI * Math.pow(r, 3);
    let area = 4 * Math.PI * Math.pow(r, 2);
    alert("Volume of Sphere: " + volume.toFixed(6) + "\nArea of Sphere: " + area.toFixed(6));
}