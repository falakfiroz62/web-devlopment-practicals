function calculate(operator) {
  const a = document.getElementById("num1").value;
  const b = document.getElementById("num2").value;
  const output = document.getElementById("result");

  if (a === "" || b === "") {
    output.textContent = "Please enter both numbers";
    return;
  }

  const x = Number(a);
  const y = Number(b);
  let result;

  if (operator === "+") result = x + y;
  else if (operator === "-") result = x - y;
  else if (operator === "*") result = x * y;
  else if (y === 0) result = "Cannot divide by zero";
  else result = x / y;

  output.textContent = "Result: " + result;
}
