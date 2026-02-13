const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");

const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;

        if (button.id === "clear") {
            expression = "";
            resultDisplay.textContent = "0";
            expressionDisplay.textContent = "";
            return;
        }

        if (button.id === "delete") {
            expression = expression.slice(0, -1);
            expressionDisplay.textContent = expression;
            return;
        }

        if (button.classList.contains("equal")) {
            try {
                let result = eval(expression);
                resultDisplay.textContent = result;
            } catch {
                resultDisplay.textContent = "Error";
            }
            return;
        }

        if (value) {
            expression += value;
            expressionDisplay.textContent = expression;
        }

    });
});
