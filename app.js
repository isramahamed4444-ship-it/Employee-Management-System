
// EMPLOYEE MANAGEMENT SYSTEM

// Departments
const departments = [
    "IT",
    "Human Resources",
    "Marketing",
    "Finance"
];

// Load employees from browser storage
let employees = JSON.parse(
    localStorage.getItem("employees")
) || [];

// Save employees
function saveEmployees() {
    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );
}

// Display employees
function displayEmployees(list = employees) {

    const table = document.getElementById("employeeTable");

    table.innerHTML = "";

    list.forEach(employee => {

        table.innerHTML += `
            <tr>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.position}</td>
                <td>${employee.department}</td>
                <td>
                    <span class="status-active">
                        ${employee.status}
                    </span>
                </td>
                <td>$${Number(employee.salary).toLocaleString()}</td>
                <td>
                    <button onclick="editEmployee(${employee.id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                    onclick="deleteEmployee(${employee.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    updateDashboard();
}

// Add employee
function addEmployee() {

    const name = prompt("Enter employee name:");

    if (!name || !name.trim()) return;

    const email = prompt("Enter employee email:");

    if (!email || !email.trim()) return;

    const position = prompt("Enter employee position:");

    if (!position || !position.trim()) return;

    const department = prompt(
        "Enter department: " + departments.join(", ")
    );

    if (!department || !department.trim()) return;

    const salary = Number(prompt("Enter monthly salary:"));

    if (!Number.isFinite(salary) || salary < 0) {
        alert("Please enter a valid salary.");
        return;
    }

    const employee = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        position: position.trim(),
        department: department.trim(),
        status: "Active",
        salary: salary
    };

    employees.push(employee);

    saveEmployees();

    displayEmployees();

    alert("Employee added successfully!");
}

// Delete employee
function deleteEmployee(id) {

    if (confirm("Are you sure you want to delete this employee?")) {

        employees = employees.filter(
            employee => employee.id !== id
        );

        saveEmployees();

        displayEmployees();
    }
}

// Edit employee
function editEmployee(id) {

    const employee = employees.find(
        e => e.id === id
    );

    if (!employee) return;

    const name = prompt("Employee name:", employee.name);

    if (name === null || !name.trim()) return;

    const email = prompt("Employee email:", employee.email);

    if (email === null || !email.trim()) return;

    const position = prompt("Position:", employee.position);

    if (position === null || !position.trim()) return;

    const salaryInput = prompt("Salary:", employee.salary);

    if (salaryInput === null) return;

    const salary = Number(salaryInput);

    if (!Number.isFinite(salary) || salary < 0) {
        alert("Invalid salary.");
        return;
    }

    employee.name = name.trim();
    employee.email = email.trim();
    employee.position = position.trim();
    employee.salary = salary;

    saveEmployees();

    displayEmployees();

    alert("Employee updated successfully!");
}

// Search employees
document.getElementById("searchInput")
.addEventListener("input", function() {

    const search = this.value.toLowerCase();

    const filtered = employees.filter(employee =>
        employee.name.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search) ||
        employee.position.toLowerCase().includes(search)
    );

    displayEmployees(filtered);

});

// Dashboard statistics
function updateDashboard() {

    document.getElementById("totalEmployees")
    .textContent = employees.length;

    document.getElementById("activeEmployees")
    .textContent = employees.filter(
        employee => employee.status === "Active"
    ).length;

    document.getElementById("totalDepartments")
    .textContent = departments.length;

    const payroll = employees.reduce(
        (total, employee) => total + Number(employee.salary),
        0
    );

    document.getElementById("totalPayroll")
    .textContent = "$" + payroll.toLocaleString();

}

// Department display
function displayDepartments() {

    const container = document.getElementById("departmentList");

    container.innerHTML = departments.map(department => `
        <div class="department-card">
            <h3>${department}</h3>
            <p>
                ${employees.filter(
                    e => e.department.toLowerCase() === department.toLowerCase()
                ).length} Employees
            </p>
        </div>
    `).join("");

}

// Attendance display
function displayAttendance() {

    const container = document.getElementById("attendanceList");

    container.innerHTML = employees.map(employee => `
        <div class="department-card">
            <h3>${employee.name}</h3>
            <p>Department: ${employee.department}</p>
            <p>Status: ${employee.status}</p>
        </div>
    `).join("") || "<p>No employees available.</p>";

}

// Payroll display
function displayPayroll() {

    const container = document.getElementById("payrollList");

    container.innerHTML = employees.map(employee => `
        <div class="department-card">
            <h3>${employee.name}</h3>
            <p>Monthly salary: $${Number(employee.salary).toLocaleString()}</p>
        </div>
    `).join("") || "<p>No payroll records available.</p>";

}

// Add employee button
document.getElementById("addEmployeeBtn")
.addEventListener("click", addEmployee);

// Start application
displayEmployees();
displayDepartments();
displayAttendance();
displayPayroll();
