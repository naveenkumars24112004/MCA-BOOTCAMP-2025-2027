function countCharacters() {
    let text = prompt("Enter the text below:");
    let letters = 0, digits = 0, spaces = 0, others = 0;
    for (let ch of text) {
        if (/[a-zA-Z]/.test(ch)) letters++;
        else if (/[0-9]/.test(ch)) digits++;
        else if (ch === " ") spaces++;
        else others++;
    }
    alert("Letters: " + letters + "\nDigits: " + digits + "\nSpace Chars: " + spaces + "\nOthers: " + others);
}