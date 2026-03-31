let expression = "";

function input(value) {
  const operators = ["+", "-", "*", "/"];
  const lastChar = expression.slice(-1);

  // 첫 입력이 +, *, / 인 경우 막기 (- 는 음수로 허용)
  if (expression === "" && ["+", "*", "/"].includes(value)) return;

  // 연산자 연속 입력 방지
  if (operators.includes(value) && operators.includes(lastChar)) {
    expression = expression.slice(0, -1);
  }

  // 소수점 중복 방지
  if (value === ".") {
    const parts = expression.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes(".")) return;
    // 소수점 앞에 숫자 없으면 0 자동 추가
    if (lastPart === "") {
      expression += "0";
    }
  }

  expression += value;
  updateDisplay();
}

function calculate() {
  if (!expression) return;

  // 수식이 연산자로 끝나는 경우 마지막 연산자 제거
  const operators = ["+", "-", "*", "/"];
  let trimmed = expression;
  while (trimmed.length > 0 && operators.includes(trimmed.slice(-1))) {
    trimmed = trimmed.slice(0, -1);
  }
  if (!trimmed) return;

  try {
    const result = evaluate(trimmed);

    // 0으로 나누기 처리
    if (!isFinite(result)) {
      document.getElementById("expression").textContent = trimmed + " =";
      document.getElementById("result").textContent = "0으로 나눌 수 없습니다";
      expression = "";
      return;
    }

    document.getElementById("expression").textContent = trimmed + " =";
    document.getElementById("result").textContent = parseFloat(result.toFixed(10));
    expression = String(parseFloat(result.toFixed(10)));
  } catch {
    document.getElementById("result").textContent = "오류";
    expression = "";
  }
}

// Function() 대신 직접 사칙연산 파서 구현
function evaluate(expr) {
  // 토큰 분리 (숫자와 연산자)
  const tokens = expr.match(/(\d+\.?\d*|\.\d+|[+\-*/])/g);
  if (!tokens) throw new Error("잘못된 수식");

  // 숫자와 연산자 분리
  const numbers = [];
  const ops = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (["+", "-", "*", "/"].includes(token)) {
      ops.push(token);
    } else {
      numbers.push(parseFloat(token));
    }
  }

  // 1단계: *, / 먼저 계산 (연산자 우선순위)
  let i = 0;
  while (i < ops.length) {
    if (ops[i] === "*" || ops[i] === "/") {
      const result = ops[i] === "*"
        ? numbers[i] * numbers[i + 1]
        : numbers[i] / numbers[i + 1];
      numbers.splice(i, 2, result);
      ops.splice(i, 1);
    } else {
      i++;
    }
  }

  // 2단계: +, - 계산
  let result = numbers[0];
  for (let j = 0; j < ops.length; j++) {
    if (ops[j] === "+") result += numbers[j + 1];
    else if (ops[j] === "-") result -= numbers[j + 1];
  }

  return result;
}

function clearAll() {
  expression = "";
  document.getElementById("expression").textContent = "";
  document.getElementById("result").textContent = "0";
}

function deleteLast() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function updateDisplay() {
  const display = expression
    .replace(/\*/g, "×")
    .replace(/\//g, "÷")
    .replace(/-/g, "−");
  document.getElementById("expression").textContent = "";
  document.getElementById("result").textContent = display || "0";
}
