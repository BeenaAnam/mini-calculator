function calculate() {
  let num1Str = document.getElementById("num1").value;
  let num2Str = document.getElementById("num2").value;
  let operator = document.getElementById("operator").value;

  // ✅ Check for empty inputs
  if (num1Str.trim() === "" || num2Str.trim() === "") {
    alert("Please type both numbers");
    return;
  }

  // ✅ Convert to numbers only after checking empty
  let num1 = Number(num1Str);
  let num2 = Number(num2Str);

  // Block divide/mod by zero
  if ((operator === "/" || operator === "%") && num2 === 0) {
    alert("Cannot divide by 0.");
    return;
  }

  let total;
  switch (operator) {
    case "+": total = num1 + num2; break;
    case "-": total = num1 - num2; break;
    case "*": total = num1 * num2; break;
    case "/": total = num1 / num2; break;
    case "%": total = num1 % num2; break;
    default:
      alert("Unknown operator");
      return;
  }

  document.getElementById("result").value = `${num1} ${operator} ${num2} = ${total}`;
}
// It will do the same thing ✅ → convert the string from input into a number.

// 🔑 Difference between + and Number()

// Both convert strings → numbers.
// Example: "10" becomes 10.

// Behavior is almost the same for numeric strings.

// +"10" → 10

// Number("10") → 10

// Empty string case:

// +"" → 0

// Number("") → 0

// Non-numeric string case:

// +"abc" → NaN

// Number("abc") → NaN

// So practically, both work fine here.