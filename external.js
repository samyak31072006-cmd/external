function checkArmstrong() {
    let num = document.getElementById("number").value;

    if (num === "") {
        document.getElementById("result").innerText = "Please enter a number!";
        return;
    }

    let originalNum = Number(num);
    let digits = num.length;
    let sum = 0;

    for (let digit of num) {
        sum += Math.pow(Number(digit), digits);
    }

    if (sum === originalNum) {
        document.getElementById("result").innerText =
            originalNum + " is an Armstrong Number.";
    } else {
        document.getElementById("result").innerText =
            originalNum + " is NOT an Armstrong Number.";
    }
}