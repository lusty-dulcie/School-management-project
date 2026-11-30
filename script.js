let students = JSON.parse(localStorage.getItem("students")) || [];

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");

// Save data
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display students
function displayStudents() {
    studentTable.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.adm}</td>
            <td>${student.name}</td>
            <td>${student.className}</td>

            <td>
                <select onchange="updateAttendance(${index}, this.value)">
                    <option value="Not Marked"
                        ${student.attendance === "Not Marked" ? "selected" : ""}>
                        Not Marked
                    </option>

                    <option value="Present"
                        ${student.attendance === "Present" ? "selected" : ""}>
                        Present
                    </option>

                    <option value="Absent"
                        ${student.attendance === "Absent" ? "selected" : ""}>
                        Absent
                    </option>
                </select>
            </td>

            <td>
                <input class="grade-input" type="number"
                    min="0" max="100"
                    value="${student.grade}"
                    onchange="updateGrade(${index}, this.value)">
            </td>

            <td>
                <button class="delete-btn"
                    onclick="deleteStudent(${index})">
                Delete
                </button>
            </td>
        `;

        studentTable.appendChild(row);
    });

    updateDashboard();
}

// Register student
studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const className = document.getElementById("studentClass").value.trim();
    const adm = document.getElementById("studentAdm").value.trim();

    // Prevent duplicate admission numbers
    if (students.some(student => student.adm === adm)) {
        alert("This admission number already exists!");
        return;
    }

    const newStudent = {
        name: name,
        className: className,
        adm: adm,
        attendance: "Not Marked",
        grade: 0
    };

    students.push(newStudent);

    saveData();
    displayStudents();
    studentForm.reset();
});

// Update attendance
function updateAttendance(index, value) {
    students[index].attendance = value;

    saveData();
    displayStudents();
}

// Update grade
function updateGrade(index, value) {
    const grade = Number(value);

    if (value === "" || grade < 0 || grade > 100) {
        alert("Enter a grade between 0 and 100.");
        displayStudents();
        return;
    }

    students[index].grade = grade;

    saveData();
    displayStudents();
}

// Delete student
function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);

        saveData();
        displayStudents();
    }
}

// Dashboard statistics
function updateDashboard() {
    document.getElementById("totalStudents").textContent =
        students.length;

    const present = students.filter(student =>
        student.attendance === "Present"
    ).length;

    document.getElementById("presentStudents").textContent =
        present;

    const average = students.length > 0
        ? students.reduce((sum, student) =>
            sum + Number(student.grade), 0) / students.length
        : 0;

    document.getElementById("averageGrade").textContent =
        average.toFixed(1) + "%";
}

// Start the system
displayStudents();