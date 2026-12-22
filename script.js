
// Array of student objects

const students = [
    {
        name: "Janhavi Sonar",
        marks: 92,
        class: "Second Year",
        address: "Jalgaon, Maharashtra"
    },

    {
        name: "Rahul Patil",
        marks: 85,
        class: "Second Year",
        address: "Pune, Maharashtra"
    },

    {
        name: "Priya Sharma",
        marks: 90,
        class: "First Year",
        address: "Mumbai, Maharashtra"
    },

    {
        name: "Amit Deshmukh",
        marks: 78,
        class: "Third Year",
        address: "Nashik, Maharashtra"
    },

    {
        name: "Sneha Joshi",
        marks: 95,
        class: "Second Year",
        address: "Nagpur, Maharashtra"
    },

    {
        name: "Rohan Kulkarni",
        marks: 82,
        class: "First Year",
        address: "Solapur, Maharashtra"
    }
];

// Function to display student records

function displayStudents(studentList) {

    const container = document.getElementById("studentContainer");

    const noResults = document.getElementById("noResults");

    const count = document.getElementById("studentCount");

    // Clear previous cards

    container.innerHTML = "";

    // Update student count

    count.textContent = `Showing ${studentList.length} students`;

    // Show message if no student found

    noResults.hidden = studentList.length !== 0;

    // Use MAP function to create student cards

    const studentCards = studentList.map(student => {

        const card = document.createElement("div");

        card.className = "student-card";

        const heading = document.createElement("h3");
        heading.textContent = student.name;

        const marks = document.createElement("p");
        marks.innerHTML = `<strong>Marks:</strong> ${student.marks}`;

        const studentClass = document.createElement("p");
        studentClass.innerHTML = `<strong>Class:</strong> ${student.class}`;

        const address = document.createElement("p");
        address.innerHTML = `<strong>Address:</strong> ${student.address}`;

        card.append(heading, marks, studentClass, address);

        return card;

    });

    // Add cards to webpage

    studentCards.forEach(card => {
        container.appendChild(card);
    });
}

// Search functionality

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase().trim();

    // Use FILTER function to search by name

    const filteredStudents = students.filter(student => {

        return student.name.toLowerCase().includes(searchText);

    });

    // Display filtered student records

    displayStudents(filteredStudents);

});

// Display all students when page loads

displayStudents(students);