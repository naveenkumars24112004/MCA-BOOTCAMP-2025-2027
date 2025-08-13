function colorCode() {
    let colour = prompt("Enter Color code character:").toLowerCase();
    let name;
    switch (colour) {
        case 'r': name = "RED"; break;
        case 'g': name = "GREEN"; break;
        case 'b': name = "BLUE"; break;
        default: name = "BLACK";
    }
    alert("Color Code " + colour + " is " + name);
}