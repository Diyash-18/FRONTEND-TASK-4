// Array to store student objects
let students = [];


// Form submit event
document.getElementById("studentForm").onsubmit = function(event){

    event.preventDefault();

    // Getting values
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const course = document.getElementById("course").value.trim();

    const errorMsg = document.getElementById("errorMsg");

    // Regex Validation
    const nameRegex = /^[A-Za-z ]{3,30}$/;
    const ageRegex = /^(1[6-9]|[2-9][0-9])$/;
    const courseRegex = /^[A-Za-z ]{2,30}$/;

    // Validation Check
    if(!nameRegex.test(name)){
        errorMsg.innerHTML =
        "Name should contain only letters (min 3 characters)";
        return;
    }

    if(!ageRegex.test(age)){
        errorMsg.innerHTML =
        "Age should be between 16 and 99";
        return;
    }

    if(!courseRegex.test(course)){
        errorMsg.innerHTML =
        "Course should contain only letters";
        return;
    }

    // Clear error message
    errorMsg.innerHTML = "";

    // Student Object
    const student = {
        name,
        age,
        course
    };

    // Push object into array
    students.push(student);

    // Render table
    renderStudents();

    // Reset form
    document.getElementById("studentForm").reset();
};



// Function to render students
function renderStudents(){

    const studentList =
    document.getElementById("studentList");

    const studentCount =
    document.getElementById("studentCount");

    // Count display
    studentCount.innerHTML = students.length;

    // No data
    if(students.length === 0){

        studentList.innerHTML = `
            <tr>
                <td colspan="5" class="no-data">
                    No Students Added
                </td>
            </tr>
        `;

        return;
    }

    // Using map()
    studentList.innerHTML = students.map((student,index)=>{

        return `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.course}</td>
                <td>
                    <button 
                        class="delete-btn"
                        onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    }).join("");
}



// Delete function
function deleteStudent(index){

    students.splice(index,1);

    renderStudents();
}



// Initial display
renderStudents();