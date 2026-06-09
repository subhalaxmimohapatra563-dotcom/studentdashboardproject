const students = [];

const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");

const totalStudents = document.getElementById("totalStudents");
const averageAge = document.getElementById("averageAge");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        age: parseInt(document.getElementById("age").value),
        mobile: document.getElementById("mobile").value
    };

    students.push(student);

    displayStudents();
    updateStatistics();

    form.reset();
});

function displayStudents() {

    tableBody.innerHTML = "";

    students.forEach((student, index) => {

        const row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>${student.age}</td>
                <td>${student.mobile}</td>
                <td>
                    <button class="delete-btn"
                            onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

        tableBody.innerHTML += row;
    });
}

function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
    updateStatistics();
}

function updateStatistics() {

    totalStudents.textContent = students.length;

    if (students.length === 0) {
        averageAge.textContent = 0;
        return;
    }

    const totalAge = students.reduce(
        (sum, student) => sum + student.age,
        0
    );

    averageAge.textContent =
        (totalAge / students.length).toFixed(1);
}