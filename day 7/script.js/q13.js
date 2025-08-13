function smallestNumber() {
    let n = parseInt(prompt("Enter how many numbers you want to input:"));
    let smallest = parseFloat(prompt("Enter number 1:"));
    for (let i = 2; i <= n; i++) {
        let num = parseFloat(prompt("Enter number " + i + ":"));
        if (num < smallest) smallest = num;
    }
    alert("The smallest number is: " + smallest);
}