let history = [];

function handleCalculate() {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const op = document.getElementById('operator').value;
    
    if (isNaN(n1) || isNaN(n2)) return alert("Enter numbers!");

    let res;
    if (op === "+") res = n1 + n2;
    else if (op === "-") res = n1 - n2;
    else if (op === "*") res = n1 * n2;
    else if (op === "/") res = n1 / n2;

    document.getElementById('result-display').innerText = `Result: ${res}`;
    
    // Add to history object
    const entry = { operands: [n1, n2], operator: op, result: res };
    history.push(entry);
    
    updateHistoryUI();
}

function updateHistoryUI() {
    const list = document.getElementById('history-list');
    list.innerHTML = ""; // Clear current view

    if (history.length === 0) {
        list.innerHTML = "<li>No stored calculations.</li>";
    } else {
        history.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.operands[0]} ${item.operator} ${item.operands[1]} = ${item.result}`;
            list.appendChild(li);
        });
    }
}

function clearHistory() {
    history = [];
    updateHistoryUI();
    document.getElementById('result-display').innerText = "Result: --";
}