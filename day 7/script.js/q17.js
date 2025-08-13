function waterState() {
    let temp = parseFloat(prompt("Enter the water temperature:"));
    let state;
    if (temp < 0) state = "ICE";
    else if (temp <= 100) state = "WATER";
    else state = "STEAM";
    alert("Water status is " + state + " for the Temperature " + temp.toFixed(2));
}