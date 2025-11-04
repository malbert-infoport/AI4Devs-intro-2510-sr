document.getElementById("reverseBtn").addEventListener("click", function () {
    const input = document.getElementById("inputString").value;
    const reversed = input.split('').reverse().join('');
    document.getElementById("resultLabel").innerText = reversed;
});

document.getElementById("copyBtn").addEventListener("click", function () {
    const text = document.getElementById("resultLabel").innerText;
    navigator.clipboard.writeText(text);
});
