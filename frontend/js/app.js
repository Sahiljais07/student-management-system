
const API_BASE_URL = "http://127.0.0.1:8000";
let allStudentsData = [];
// Load dashboard data

// Load dashboard data
async function loadDashboard() {

    try {

        const [studentsResponse, coursesResponse] = await Promise.all([
            fetch(`${API_BASE_URL}/students/?skip=0&limit=100&sort_by=id&order=desc`),
            fetch(`${API_BASE_URL}/courses/`)
        ]);

        if (!studentsResponse.ok || !coursesResponse.ok) {
            throw new Error("Failed to fetch dashboard data");
        }

        const students = await studentsResponse.json();
        const courses = await coursesResponse.json();

        // Display total records fetched
        document.getElementById("totalStudents").textContent =
            students.length;

        document.getElementById("totalCourses").textContent =
            courses.length;

        // Display only the latest five students
        displayRecentStudents(students.slice(0, 5));

        console.log("Dashboard data loaded successfully!");

    } catch (error) {

        console.error("Dashboard loading error:", error);

    }
}


// Display recent students
function displayRecentStudents(students) {
    const tableBody = document.getElementById("recentStudents");

    tableBody.replaceChildren();

    if (students.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "empty-message";
        cell.textContent = "No student records found.";

        row.appendChild(cell);
        tableBody.appendChild(row);

        return;
    }

    students.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.course,
            student.age
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

       // Create Action column
    const actionCell = document.createElement("td");

    // Create Edit button
    const editButton = document.createElement("button");

editButton.className = "btn btn-sm btn-warning";
editButton.textContent = "Edit";

editButton.addEventListener("click", function() {
    openEditStudentModal(student);
});

// Add Edit button
actionCell.appendChild(editButton);

// Create Delete button
const deleteButton = document.createElement("button");

deleteButton.className = "btn btn-sm btn-danger ms-2";
deleteButton.textContent = "Delete";

deleteButton.addEventListener("click", function() {
    deleteStudent(student.id);
});

actionCell.appendChild(deleteButton);

row.appendChild(actionCell);

        tableBody.appendChild(row);
    });
}


// Sidebar navigation

function setupNavigation() {

    const menuLinks = document.querySelectorAll(".menu-link[data-page]");
    const pages = document.querySelectorAll(".page-view");

    const pageTitle = document.getElementById("pageTitle");
    const pageSubtitle = document.getElementById("pageSubtitle");

    const pageDetails = {
        dashboard: {
            title: "Dashboard",
            subtitle: "Overview of your student management system"
        },
        students: {
            title: "Students",
            subtitle: "Manage all student records"
        },
        courses: {
            title: "Courses",
            subtitle: "Manage all available courses"
        }
    };

    menuLinks.forEach(link => {

        link.addEventListener("click", function(event) {

            event.preventDefault();

            const selectedPage = this.dataset.page;

            // Update active sidebar link
            menuLinks.forEach(menuLink => {
                menuLink.classList.remove("active");
            });

            this.classList.add("active");

            // Hide all pages
            pages.forEach(page => {
                page.hidden = true;
            });

            // Show selected page
            const targetPage = document.getElementById(
                `${selectedPage}Page`
            );

            if (targetPage) {
                targetPage.hidden = false;
            }

            // Load data for selected page
            if (selectedPage === "students") {
              loadAllStudents();
              loadCourseOptions();
}

            if (selectedPage === "courses") {
                loadAllCourses();
            }

            // Update page heading
            if (pageDetails[selectedPage]) {
                pageTitle.textContent = pageDetails[selectedPage].title;
                pageSubtitle.textContent = pageDetails[selectedPage].subtitle;
            }

        });

    });

}


// Load all students from FastAPI

// Load all students from FastAPI
async function loadAllStudents() {

    const tableBody = document.getElementById("allStudents");

    try {

        // Display loading message
        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-message">
                    Loading students...
                </td>
            </tr>
        `;

        const response = await fetch(
            `${API_BASE_URL}/students/?skip=0&limit=100&sort_by=id&order=desc`
        );

        if (!response.ok) {
            throw new Error("Failed to load students");
        }

        const students = await response.json();

        allStudentsData = students;

        displayAllStudents(students);

        console.log("All students loaded successfully!");

    } catch (error) {

        console.error("Students loading error:", error);


        tableBody.replaceChildren();

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "empty-message";
        cell.textContent = "Unable to load students.";

        row.appendChild(cell);
        tableBody.appendChild(row);

    }
}


// Display students in the table
function displayAllStudents(students) {

    const tableBody = document.getElementById("allStudents");

    tableBody.replaceChildren();

    if (students.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "empty-message";
      cell.textContent = "No students available. Add your first student to get started.";

        row.appendChild(cell);
        tableBody.appendChild(row);

        return;
    }

    students.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.course,
            student.age
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;

            row.appendChild(cell);

        });

        // Actions column
        const actionCell = document.createElement("td");

        // Edit button
        const editButton = document.createElement("button");

        editButton.className = "btn btn-sm btn-warning";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            openEditStudentModal(student);
        });

        actionCell.appendChild(editButton);

        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.className = "btn btn-sm btn-danger ms-2";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        tableBody.appendChild(row);

    });

}

// Load all courses from FastAPI
async function loadAllCourses() {

    const tableBody = document.getElementById("allCourses");

    try {

        // Display loading message
tableBody.innerHTML = `
    <tr>
        <td colspan="4" class="empty-message">
            Loading courses...
        </td>
    </tr>
`;
        const response = await fetch(`${API_BASE_URL}/courses/`);

        if (!response.ok) {
            throw new Error("Failed to load courses");
        }

        const courses = await response.json();

        tableBody.replaceChildren();

        if (courses.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 4;
            cell.className = "empty-message";
            cell.textContent = "No courses available. Add your first course to get started.";

            row.appendChild(cell);
            tableBody.appendChild(row);

            return;
        }

        courses.forEach(course => {

            const row = document.createElement("tr");

            const values = [
                course.id,
                course.course_name,
                Array.isArray(course.students)
                    ? course.students.length
                    : 0
            ];

            values.forEach(value => {

                const cell = document.createElement("td");
                cell.textContent = value;

                row.appendChild(cell);

            });

            // Create Action column
            const actionCell = document.createElement("td");

            // Edit button
            const editButton = document.createElement("button");

            editButton.className = "btn btn-sm btn-warning";
            editButton.textContent = "Edit";

            editButton.addEventListener("click", function() {
                openEditCourseModal(course);
            });

            actionCell.appendChild(editButton);

            // Delete button
            const deleteButton = document.createElement("button");

            deleteButton.className = "btn btn-sm btn-danger ms-2";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function() {
                deleteCourse(course.id);
            });

            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);

            tableBody.appendChild(row);

        });

        console.log("All courses loaded successfully!");

    } catch (error) {

        console.error("Courses loading error:", error);

        tableBody.replaceChildren();

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.className = "empty-message";
        cell.textContent = "Unable to load courses.";

        row.appendChild(cell);
        tableBody.appendChild(row);

    }
}


// Load courses into the Add Student form
async function loadCourseOptions() {

    const courseDropdown = document.getElementById("studentCourse");
    const filterDropdown = document.getElementById("courseFilter");

    try {

        const response = await fetch(`${API_BASE_URL}/courses/`);

        if (!response.ok) {
            throw new Error("Failed to load courses");
        }

        const courses = await response.json();

        courseDropdown.replaceChildren();

        // Populate course filter
filterDropdown.replaceChildren();

const allCoursesOption = document.createElement("option");
allCoursesOption.value = "";
allCoursesOption.textContent = "All Courses";

filterDropdown.appendChild(allCoursesOption);
        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Select a course";

        courseDropdown.appendChild(defaultOption);

        courses.forEach(course => {

            const option = document.createElement("option");

            option.value = course.id;
            option.textContent = course.course_name;

            courseDropdown.appendChild(option);
            // Add course to the filter dropdown
const filterOption = document.createElement("option");

filterOption.value = course.id;
filterOption.textContent = course.course_name;

filterDropdown.appendChild(filterOption);
        });

        console.log("Course options loaded successfully!");

    } catch (error) {

        console.error("Course dropdown error:", error);

    }
}


async function addStudent(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const age = Number(document.getElementById("studentAge").value);
    const courseId = Number(document.getElementById("studentCourse").value);


    // Validate student name
    if (name.length < 2 || name.length > 50) {
        alert("Student name must contain between 2 and 50 characters.");
        return;
    }

    // Validate student age
    if (!Number.isInteger(age) || age < 1 || age > 100) {
        alert("Please enter a valid age between 1 and 100.");
        return;
    }

    // Validate course selection
    if (!courseId) {
        alert("Please select a course.");
        return;
    }

    const studentData = {
        name: name,
        age: age,
        course_id: courseId
    };

    // Get Save Student button
const submitButton = document.querySelector(
    "#addStudentForm button[type='submit']"
);

// Disable button while saving
submitButton.disabled = true;
submitButton.textContent = "Saving...";

    try {

        const response = await fetch(`${API_BASE_URL}/students/`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(studentData)

        });

        if (!response.ok) {

            const errorData = await response.json();

            throw new Error(
                errorData.detail || "Failed to add student"
            );

        }

        alert("Student added successfully!");

        // Close the modal
        const modalElement = document.getElementById("addStudentModal");
        const modalInstance = bootstrap.Modal.getInstance(modalElement);

        if (modalInstance) {
            modalInstance.hide();
        }

        // Clear the form
        document.getElementById("addStudentForm").reset();

        // Refresh student records
        await loadAllStudents();

        // Refresh dashboard statistics
        await loadDashboard();

        console.log("Student added successfully!");

        } catch (error) {

        console.error("Add student error:", error);

        alert(error.message);

    } finally {

        // Re-enable Save Student button
        submitButton.disabled = false;
        submitButton.textContent = "Save Student";

    }

}

// Add a new course
async function addCourse(event) {

    event.preventDefault();

    const courseName = document.getElementById("courseName").value.trim();

    const courseData = {
        course_name: courseName
    };

    // Validate course name
if (courseName.length < 2 || courseName.length > 50) {
    alert("Course name must contain between 2 and 50 characters.");
    return;
}
    try {

        const response = await fetch(`${API_BASE_URL}/courses/`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(courseData)

        });

        if (!response.ok) {

            const errorData = await response.json();

            throw new Error(
                errorData.detail || "Failed to add course"
            );

        }

        alert("Course added successfully!");

        // Close modal
        const modalElement = document.getElementById("addCourseModal");
        const modalInstance = bootstrap.Modal.getInstance(modalElement);

        if (modalInstance) {
            modalInstance.hide();
        }

        // Clear form
        document.getElementById("addCourseForm").reset();

        // Refresh course table
        await loadAllCourses();

        // Refresh dashboard statistics
        await loadDashboard();

        // Refresh course dropdown in student forms
        await loadCourseOptions();

        console.log("Course added successfully!");

    } catch (error) {

        console.error("Add course error:", error);

        alert(error.message);

    }

}



// Open Edit Student Modal
async function openEditStudentModal(student) {

    // Store the selected student's ID
    document.getElementById("editStudentId").value = student.id;

    // Fill existing student details
    document.getElementById("editStudentName").value = student.name;
    document.getElementById("editStudentAge").value = student.age;

    // Load available courses
    const courseDropdown = document.getElementById("editStudentCourse");

    try {

        const response = await fetch(`${API_BASE_URL}/courses/`);

        if (!response.ok) {
            throw new Error("Failed to load courses");
        }

        const courses = await response.json();

        courseDropdown.replaceChildren();

        courses.forEach(course => {

            const option = document.createElement("option");

            option.value = course.id;
            option.textContent = course.course_name;

            // Select the student's current course
            if (course.course_name === student.course) {
                option.selected = true;
            }

            courseDropdown.appendChild(option);

        });

        // Open the modal
        const modalElement = document.getElementById("editStudentModal");

        const modalInstance = new bootstrap.Modal(modalElement);

        modalInstance.show();

    } catch (error) {

        console.error("Edit modal error:", error);

        alert("Unable to load course information.");

    }

}

// Open Edit Course Modal
function openEditCourseModal(course) {

    document.getElementById("editCourseId").value = course.id;
    document.getElementById("editCourseName").value = course.course_name;

    const modalElement = document.getElementById("editCourseModal");
    const modalInstance = new bootstrap.Modal(modalElement);

    modalInstance.show();
}


// Update existing student
async function updateStudent(event) {

    event.preventDefault();

    const studentId = document.getElementById("editStudentId").value;

    const studentData = {
        name: document.getElementById("editStudentName").value.trim(),
        age: Number(document.getElementById("editStudentAge").value),
        course_id: Number(document.getElementById("editStudentCourse").value)
    };
    // Validate student name
if (studentData.name.length < 2 || studentData.name.length > 50) {
    alert("Student name must contain between 2 and 50 characters.");
    return;
}

// Validate student age
if (!Number.isInteger(studentData.age) ||
    studentData.age < 1 || studentData.age > 100) {
    alert("Please enter a valid age between 1 and 100.");
    return;
}

// Validate course selection
if (!studentData.course_id) {
    alert("Please select a course.");
    return;
}

    try {

        const response = await fetch(
            `${API_BASE_URL}/students/${studentId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || "Failed to update student");
        }

        alert("Student updated successfully!");

        const modalElement = document.getElementById("editStudentModal");
        const modalInstance = bootstrap.Modal.getInstance(modalElement);

        if (modalInstance) {
            modalInstance.hide();
        }

        await loadAllStudents();
        await loadDashboard();

    } catch (error) {

        console.error("Update student error:", error);
        alert(error.message);

    }
}


// Update existing course
async function updateCourse(event) {

    event.preventDefault();

    const courseId = document.getElementById("editCourseId").value;

    const courseData = {
        course_name: document.getElementById("editCourseName").value.trim()
    };

    // Validate course name
if (courseData.course_name.length < 2 ||
    courseData.course_name.length > 50) {

    alert("Course name must contain between 2 and 50 characters.");
    return;
}
    try {

        const response = await fetch(
            `${API_BASE_URL}/courses/${courseId}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(courseData)
            }
        );

        if (!response.ok) {

            const errorData = await response.json();

            throw new Error(
                errorData.detail || "Failed to update course"
            );

        }

        alert("Course updated successfully!");

        // Close modal
        const modalElement = document.getElementById("editCourseModal");
        const modalInstance = bootstrap.Modal.getInstance(modalElement);

        if (modalInstance) {
            modalInstance.hide();
        }

        // Refresh course table
        await loadAllCourses();

        // Refresh dashboard
        await loadDashboard();

        // Refresh student course dropdown
        await loadCourseOptions();

        console.log("Course updated successfully!");

    } catch (error) {

        console.error("Update course error:", error);

        alert(error.message);

    }

}

// Delete existing course
async function deleteCourse(courseId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `${API_BASE_URL}/courses/${courseId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {

            const errorData = await response.json();

            throw new Error(
                errorData.detail || "Failed to delete course"
            );

        }

        alert("Course deleted successfully!");

        await loadAllCourses();
        await loadDashboard();
        await loadCourseOptions();

    } catch (error) {

        console.error("Delete course error:", error);

        alert(error.message);

    }
}

// Delete existing student
async function deleteStudent(studentId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `${API_BASE_URL}/students/${studentId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {

            const errorData = await response.json();

            throw new Error(
                errorData.detail || "Failed to delete student"
            );

        }

        alert("Student deleted successfully!");

        await loadAllStudents();
        await loadDashboard();

        console.log("Student deleted successfully!");

    } catch (error) {

        console.error("Delete student error:", error);

        alert(error.message);

    }

}

// Search and filter students
function filterStudents() {

    const searchTerm = document
        .getElementById("studentSearch")
        .value.trim().toLowerCase();

    const selectedCourseId = document
        .getElementById("courseFilter").value;

    const selectedCourse = document
        .getElementById("courseFilter")
        .selectedOptions[0].textContent;

    const filteredStudents = allStudentsData.filter(student => {

        const matchesName = student.name
            .toLowerCase()
            .includes(searchTerm);

        const matchesCourse = selectedCourseId === "" ||
            student.course === selectedCourse;

        return matchesName && matchesCourse;
    });

    displayAllStudents(filteredStudents);
}

// Run when the page loads
document.addEventListener("DOMContentLoaded", function() {

    setupNavigation();

    loadDashboard();

    // Connect Add Student form
    document.getElementById("addStudentForm")
        .addEventListener("submit", addStudent);

        // Connect Add Course form
document.getElementById("addCourseForm")
    .addEventListener("submit", addCourse);
// Connect Edit Student form
document.getElementById("editStudentForm")
    .addEventListener("submit", updateStudent);

// Connect Edit Course form
document.getElementById("editCourseForm")
    .addEventListener("submit", updateCourse);

        // Connect student search
    document.getElementById("studentSearch")
        .addEventListener("input", filterStudents);

    // Connect course filter
    document.getElementById("courseFilter")
        .addEventListener("change", filterStudents);
});
