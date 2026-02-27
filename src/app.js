import { info, success } from '@pnotify/core';
import '@pnotify/core/dist/PNotify.css';
import '@pnotify/core/dist/BrightTheme.css';
import '@pnotify/mobile/dist/PNotifyMobile.css';

const tableBody = document.querySelector("#students-table tbody");
const form = document.querySelector("#add-student-form");
const getStudentsBtn = document.querySelector("#get-students-btn");
let editStudentId = null;   


function renderStudents(students) {
    tableBody.innerHTML = "";

    students.forEach(student => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>${student.skills.join(", ")}</td>
            <td>${student.email}</td>
            <td>${student.isEnrolled ? "Так" : "Ні"}</td>
            <td>
                <button class="edit-btn">✏️</button>
                <button class="delete-btn">🗑</button>
            </td>
        `;

        tr.querySelector(".edit-btn")
            .addEventListener("click", () => fillFormForEdit(student.id));

        tr.querySelector(".delete-btn")
            .addEventListener("click", () => deleteStudent(student.id));

        tableBody.appendChild(tr);
    });
}



async function getStudents() {
    getStudentsBtn.disabled = true;
    const res = await fetch("http://localhost:3000/students");
    const students = await res.json();
    renderStudents(students);

    getStudentsBtn.disabled = false;
}

/*
function getStudents() {
    getStudentsBtn.disabled = true;

    fetch("http://localhost:3000/students")
        .then(res => res.json())
        .then(students => {
            renderStudents(students);
        });
}
*/

async function addStudent(e) {
    e.preventDefault();

    if (editStudentId) {
        await updateStudent(editStudentId);
        return;
    }

    const newStudent = {
        name: form.name.value,
        age: Number(form.age.value),
        course: form.course.value,
        skills: form.skills.value.split(",").map(s => s.trim()),
        email: form.email.value,
        isEnrolled: form.isEnrolled.checked
    };

    await fetch("http://localhost:3000/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent)
    });

    form.reset();
    await getStudents();

    success({
        title: 'Додавання',
        text: 'Студента успішно додано'
    });
}

/*
function addStudent(e) {
    e.preventDefault();

    if (editStudentId) {
        updateStudent(editStudentId);
        return;
    }

    const newStudent = {
        name: form.name.value,
        age: Number(form.age.value),
        course: form.course.value,
        skills: form.skills.value.split(",").map(s => s.trim()),
        email: form.email.value,
        isEnrolled: form.isEnrolled.checked
    };

    fetch("http://localhost:3000/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent)
    })
    .then(() => {
        form.reset();
        return getStudents();
    })
    .then(() => {
        success({
            title: 'Додавання',
            text: 'Студента успішно додано'
        });
    });
}
*/

async function updateStudent(id) {
    const updatedStudent = {
        name: form.name.value,
        age: Number(form.age.value),
        course: form.course.value,
        skills: form.skills.value.split(",").map(s => s.trim()),
        email: form.email.value,
        isEnrolled: form.isEnrolled.checked
    };

    await fetch(`http://localhost:3000/students/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedStudent)
    });

    form.reset();
    editStudentId = null;
    form.querySelector("button").textContent = "Додати студента";

    await getStudents();

    success({
        title: 'Оновлення',
        text: 'Дані оновлено'
    });
}

/*
function updateStudent(id) {
    const updatedStudent = {
        name: form.name.value,
        age: Number(form.age.value),
        course: form.course.value,
        skills: form.skills.value.split(",").map(s => s.trim()),
        email: form.email.value,
        isEnrolled: form.isEnrolled.checked
    };

    fetch(`http://localhost:3000/students/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedStudent)
    })
    .then(() => {
        form.reset();
        editStudentId = null;
        form.querySelector("button").textContent = "Додати студента";
        return getStudents();
    })
    .then(() => {
        success({
            title: 'Оновлення',
            text: 'Дані оновлено'
        });
    });
}
*/

async function fillFormForEdit(id) {
    const res = await fetch(`http://localhost:3000/students/${id}`);
    const student = await res.json();

    form.name.value = student.name;
    form.age.value = student.age;
    form.course.value = student.course;
    form.skills.value = student.skills.join(", ");
    form.email.value = student.email;
    form.isEnrolled.checked = student.isEnrolled;

    editStudentId = id;
    form.querySelector("button").textContent = "Оновити студента";

    form.scrollIntoView({ behavior: "smooth" });

    info({
        title: 'Редагування',
        text: 'Змініть данні студента'
    });
}

/*
function fillFormForEdit(id) {
    fetch(`http://localhost:3000/students/${id}`)
        .then(res => res.json())
        .then(student => {
            form.name.value = student.name;
            form.age.value = student.age;
            form.course.value = student.course;
            form.skills.value = student.skills.join(", ");
            form.email.value = student.email;
            form.isEnrolled.checked = student.isEnrolled;

            editStudentId = id;
            form.querySelector("button").textContent = "Оновити студента";

            form.scrollIntoView({ behavior: "smooth" });

            info({
                title: 'Редагування',
                text: 'Змініть данні студента'
            });
        });
}
*/

async function deleteStudent(id) {
    await fetch(`http://localhost:3000/students/${id}`, {
        method: "DELETE"
    });

    await getStudents();

    success({
        title: 'Видалення',
        text: 'Студента видалено'
    });
}

/*
function deleteStudent(id) {
    fetch(`http://localhost:3000/students/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        return getStudents();
    })
    .then(() => {
        success({
            title: 'Видалення',
            text: 'Студента видалено'
        });
    });
}
*/

getStudentsBtn.addEventListener("click", getStudents);
form.addEventListener("submit", addStudent);
