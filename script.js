// Add default 3 subjects on load
window.onload = function () {
    for (let i = 0; i < 3; i++) {
        addSubject();
    }
};

function addSubject() {
    let container = document.getElementById("subjects");

    let input = document.createElement("input");
    input.type = "number";
    input.placeholder = "Enter Marks";
    input.className = "marks";

    container.appendChild(input);
}

function calculateGrade() {
    let name = document.getElementById("name").value;
    let marks = document.querySelectorAll(".marks");
    let result = document.getElementById("result");

    if (!name) {
        result.innerHTML = "⚠️ Enter student name";
        return;
    }

    let total = 0;

    for (let m of marks) {
        let val = parseFloat(m.value);

        if (isNaN(val) || val < 0 || val > 100) {
            result.innerHTML = "⚠️ Enter valid marks (0-100)";
            return;
        }

        total += val;
    }

    let avg = total / marks.length;
    let grade;

    if (avg >= 90) grade = "A";
    else if (avg >= 75) grade = "B";
    else if (avg >= 60) grade = "C";
    else if (avg >= 50) grade = "D";
    else grade = "F";

    let color = grade === "A" ? "#22c55e" :
                grade === "B" ? "#3b82f6" :
                grade === "C" ? "#f59e0b" :
                grade === "D" ? "#a855f7" : "#ef4444";

    result.innerHTML = `
        <b>${name}</b><br>
        Total: ${total}<br>
        Average: ${avg.toFixed(2)}<br>
        Grade: <span style="color:${color}; font-size:18px;">${grade}</span>
    `;
}