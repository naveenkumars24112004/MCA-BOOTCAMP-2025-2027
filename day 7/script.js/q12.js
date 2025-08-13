function barChart() {
    let nums = prompt("Enter 5 Numbers separated by space:").split(" ").map(Number);
    let result = "";
    for (let i = 0; i < nums.length; i++) {
        result += nums[i] + " " + "*".repeat(nums[i]) + "\n";
    }
    alert(result);
}