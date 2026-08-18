// User-defined function to calculate grade.
function getGrade(average) {
    if (average >= 90) return "A+";
    if (average >= 80) return "A";
    if (average >= 70) return "B";
    if (average >= 60) return "C";
    if (average >= 50) return "D";
    return "F";
}

// User-defined function for the complete calculation.
function calculateGrade(marks) {
    let total = 0;
    for (let mark of marks) total += mark; // iteration statement
    const average = total / marks.length;
    const grade = getGrade(average);
    const status = marks.every(mark => mark >= 40) ? "PASS" : "FAIL"; // selection
    return { total, average, grade, status };
}

document.getElementById("gradeForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const marks = [1, 2, 3, 4, 5].map(i => Number(document.getElementById("m" + i).value));
    const result = calculateGrade(marks);

    document.getElementById("result").innerHTML =
        `<b>Total:</b> ${result.total}<br>
         <b>Average:</b> ${result.average.toFixed(2)}<br>
         <b>Grade:</b> ${result.grade}<br>
         <b>Status:</b> ${result.status}`;
});
