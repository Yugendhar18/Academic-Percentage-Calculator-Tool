function calculateAttendance() {
    const subject = document.getElementById('subject').value;
    const attended = parseInt(document.getElementById('attended').value);
    const total = parseInt(document.getElementById('total').value);

    if (attended > total || attended < 0 || total <= 0) {
        alert("Please enter valid values.");
        return;
    }

    const percentage = (attended / total) * 100;
    document.getElementById('result').innerText = `Attendance for ${subject}: ${percentage.toFixed(2)}%`;
}

function addSubject() {
    const container = document.getElementById('subjects-container');
    const newSubject = document.createElement('div');
    newSubject.classList.add('subject');
    newSubject.innerHTML = `
        <input type="text" class="subject-name" placeholder="Enter subject name">
        <input type="number" class="subject-marks" placeholder="Enter marks obtained">
        <input type="number" class="subject-total-marks" placeholder="Enter total marks">
    `;
    container.appendChild(newSubject);
}

function calculateMarks() {
    const subjects = document.getElementsByClassName('subject');
    let totalObtainedMarks = 0;
    let totalPossibleMarks = 0;
    let resultsHtml = "<table><tr><th>Subject</th><th>Marks Obtained</th><th>Total Marks</th><th>Percentage</th></tr>";

    for (let subject of subjects) {
        const name = subject.getElementsByClassName('subject-name')[0].value;
        const marksObtained = parseInt(subject.getElementsByClassName('subject-marks')[0].value);
        const totalMarks = parseInt(subject.getElementsByClassName('subject-total-marks')[0].value);
        
        if (name && !isNaN(marksObtained) && !isNaN(totalMarks) && marksObtained >= 0 && totalMarks > 0) {
            const percentage = (marksObtained / totalMarks) * 100;
            totalObtainedMarks += marksObtained;
            totalPossibleMarks += totalMarks;
            resultsHtml += `<tr><td>${name}</td><td>${marksObtained}</td><td>${totalMarks}</td><td>${percentage.toFixed(2)}%</td></tr>`;
        } else {
            alert("Please enter valid values.");
            return;
        }
    }

    const overallPercentage = (totalObtainedMarks / totalPossibleMarks) * 100;
    resultsHtml += `<tr><th colspan="3">Overall Percentage</th><th>${overallPercentage.toFixed(2)}%</th></tr></table>`;
    document.getElementById('results').innerHTML = resultsHtml;
}
