function secondLargestNumber() {
    let n = parseInt(prompt("Enter how many numbers:"));
    let arr = [];
    for (let i = 1; i <= n; i++) {
        arr.push(parseFloat(prompt("Enter number " + i + ":")));
    }
    let uniqueArr = [...new Set(arr)];
    uniqueArr.sort((a, b) => b - a);
    let secondLargest = uniqueArr.length > 1 ? uniqueArr[1] : "Not available";
    alert("Second largest number is: " + secondLargest);
}