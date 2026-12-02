console.log("Oikotan platform initialized.");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        console.log(`${button.textContent.trim()} clicked.`);
    });
});