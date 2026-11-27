const API_URL = 'http://localhost:3000/api/students';

// Shows search results. textContent keeps saved text from being run as HTML.
function showStudents(students) {
    const table = document.getElementById('resultTable');
    table.innerHTML = '';

    students.forEach((student) => {
        const row = table.insertRow();
        [student.name, student.studentId, student.phone, student.zip].forEach((value) => {
            row.insertCell().textContent = value;
        });

        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Delete';
        button.addEventListener('click', () => deleteStudent(student._id, student.name, row));
        row.insertCell().appendChild(button);
    });
}

async function searchStudent(event) {
    event.preventDefault();
    const name = document.getElementById('studentName').value.trim();

    try {
        const response = await fetch(`${API_URL}?name=${encodeURIComponent(name)}`);

        if (!response.ok) {
            alert("An error occurred while searching for the student.");
            return;
        }

        const students = await response.json();
        showStudents(students);

        if (students.length === 0) {
            alert("Cannot find the student.");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("An error occurred while searching for the student.");
    }
}

async function deleteStudent(id, name, row) {
    if (!confirm(`Delete student ${name}?`)) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

        if (!response.ok) {
            const error = await response.json();
            alert(`Error: ${error.error}`);
            return;
        }

        alert("Student deleted successfully.");
        row.remove();
    } catch (error) {
        console.error("Error:", error);
        alert("An error occurred while deleting the student.");
    }
}

async function addStudent(event) {
    event.preventDefault();
    const name = document.getElementById('addName').value;
    const id = document.getElementById('addId').value;
    const phone = document.getElementById('addPhone').value;
    const zip = document.getElementById('addZip').value;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, studentId: id, phone, zip })
        });

        if (!response.ok) {
            const error = await response.json();
            alert(`Error: ${error.error}`);
            return;
        }

        alert("Student added successfully!");
        document.querySelector('form[onsubmit="addStudent(event)"]').reset();
    } catch (error) {
        console.error("Error:", error);
        alert("An error occurred while adding the student.");
    }
}
