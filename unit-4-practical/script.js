// Select DOM elements
const studentNameInput = document.getElementById("studentName");
const subjectInputs = [
    document.getElementById("sub1"),
    document.getElementById("sub2"),
    document.getElementById("sub3"),
    document.getElementById("sub4"),
    document.getElementById("sub5")
];

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const errorBox = document.getElementById("errorBox");
const resultBox = document.getElementById("resultBox");

const outName = document.getElementById("outName");
const outTotal = document.getElementById("outTotal");
const outPercentage = document.getElementById("outPercentage");
const outGrade = document.getElementById("outGrade");
const outStatus = document.getElementById("outStatus");

// Function to calculate total marks and percentage
function calculateTotalAndPercentage(marksList) {
    let total = 0;
    for (let i = 0; i < marksList.length; i++) {
        total += marksList[i];
    }
    const percentage = (total / (marksList.length * 100)) * 100;
    return {
        total: total,
        percentage: percentage
    };
}

// Function to assign grade using conditional statements
function assignGrade(percentage) {
    if (percentage >= 90) {
        return { grade: "A+ (Outstanding)", status: "Pass" };
    } else if (percentage >= 80) {
        return { grade: "A (Excellent)", status: "Pass" };
    } else if (percentage >= 70) {
        return { grade: "B (Very Good)", status: "Pass" };
    } else if (percentage >= 60) {
        return { grade: "C (Good)", status: "Pass" };
    } else if (percentage >= 40) {
        return { grade: "D (Satisfactory)", status: "Pass" };
    } else {
        return { grade: "F (Fail)", status: "Fail" };
    }
}

// Function to show error message
function showError(message) {
    errorBox.textContent = message;
    errorBox.style.display = "block";
    resultBox.style.display = "none";
}

// Event listener for Calculate button
calculateBtn.addEventListener("click", function () {
    const name = studentNameInput.value.trim();

    // Validate student name
    if (name === "") {
        showError("Please enter the student's name.");
        return;
    }

    // Validate marks for all five subjects
    const marks = [];
    for (let i = 0; i < subjectInputs.length; i++) {
        const rawValue = subjectInputs[i].value.trim();
        if (rawValue === "") {
            showError("Please enter marks for all five subjects.");
            return;
        }

        const numericMark = Number(rawValue);
        if (isNaN(numericMark) || numericMark < 0 || numericMark > 100) {
            showError("Invalid marks! Each subject mark must be between 0 and 100.");
            return;
        }
        marks.push(numericMark);
    }

    // Hide error box if validation passes
    errorBox.style.display = "none";

    // Calculate results and grade
    const results = calculateTotalAndPercentage(marks);
    const gradeInfo = assignGrade(results.percentage);

    // Update DOM dynamically
    outName.textContent = name;
    outTotal.textContent = results.total;
    outPercentage.textContent = results.percentage.toFixed(2);
    outGrade.textContent = gradeInfo.grade;
    outStatus.textContent = gradeInfo.status;

    resultBox.style.display = "block";
});

// Event listener for Reset button
resetBtn.addEventListener("click", function () {
    studentNameInput.value = "";
    for (let i = 0; i < subjectInputs.length; i++) {
        subjectInputs[i].value = "";
    }
    errorBox.style.display = "none";
    resultBox.style.display = "none";
});
