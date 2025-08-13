function reverseString() {
    let text = prompt("Enter the string below:");
    let reversed = "";
    for (let i = text.length - 1; i >= 0; i--) {
        reversed += text[i];
    }
    alert("Reversed Text: " + reversed);
}