let students = []; // Holds JSON data

// Load students.json
fetch("students.json")
  .then(res => res.json())
  .then(data => students = data)
  .catch(err => console.error("Error loading student data:", err));

function login() {
    const rollNo = document.getElementById("rollNo").value.trim();
    const password = document.getElementById("password").value.trim();
    const error = document.getElementById("error");
    const studentDataDiv = document.getElementById("studentData");
    const resultsDiv = document.getElementById("results");

    const student = students.find(s => s.RollNo === rollNo && s.Password === password);

    if(student) {
        document.getElementById("loginForm").style.display = "none";
        studentDataDiv.style.display = "block";
        resultsDiv.innerHTML = "";
        displayStudent(student);
    } else {
        error.textContent = "Invalid Roll No or Password!";
    }
}

function logout() {
    document.getElementById("studentData").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("rollNo").value = "";
    document.getElementById("password").value = "";
    document.getElementById("error").textContent = "";
}

// Display results dynamically (supports new subjects)
function displayStudent(student) {
    const container = document.getElementById("results");
    container.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = `${student.Name} (Roll No: ${student.RollNo})`;
    container.appendChild(title);

    const subjects = Object.keys(student.Tests[0]).filter(k => !['TestName','Total','Percentage'].includes(k));

    const wrapper = document.createElement("div");
    wrapper.classList.add("table-responsive");

    const table = document.createElement("table");

    // Table header
    const thead = document.createElement("thead");
    let headerRow = `<tr><th>Test Name</th>`;
    subjects.forEach(sub => headerRow += `<th>${sub}</th>`);
    headerRow += `<th>Total</th><th>Percentage</th></tr>`;
    thead.innerHTML = headerRow;
    table.appendChild(thead);

    // Table body
    const tbody = document.createElement("tbody");
    student.Tests.forEach(test => {
        let row = `<tr><td>${test.TestName}</td>`;
        subjects.forEach(sub => row += `<td>${test[sub]}</td>`);
        const total = subjects.reduce((sum, s) => sum + test[s], 0);
        const percentage = (total / subjects.length).toFixed(2);
        row += `<td>${total}</td><td>${percentage}%</td></tr>`;
        tbody.innerHTML += row;
    });
    table.appendChild(tbody);

    wrapper.appendChild(table);
    container.appendChild(wrapper);

    // Average percentage
    const avgPercentage = (student.Tests.reduce((sum, t) => {
        const total = subjects.reduce((s, sub) => s + t[sub], 0);
        return sum + total/subjects.length;
    }, 0) / student.Tests.length).toFixed(2);

    const avgText = document.createElement("p");
    avgText.classList.add("avg");
    avgText.textContent = `Average Percentage: ${avgPercentage}%`;
    container.appendChild(avgText);
}
