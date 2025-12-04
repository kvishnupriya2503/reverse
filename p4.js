function reverseNumber(num) {
    let n = Math.abs(num);
    let rev = 0;

    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }

    return Math.sign(num) * rev;
}

function showResult() {
    let input = document.getElementById("num").value;

    // Check if NOT a number
    if (isNaN(input) || input.trim() === "") {
        document.getElementById("out").textContent = "Please enter a valid number";
        return;
    }

    let num = Number(input);
    let result = reverseNumber(num);

    document.getElementById("out").textContent = result;
}