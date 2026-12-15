let students = [
  {
    name: "Ada",
    score: 85,
    department: "Computer Science",
  },
  {
    name: "John",
    score: 45,
    department: "Software Engineering",
  },
  {
    name: "Chisom",
    score: 72,
    department: "Information Technology",
  },
  {
    name: "Tunde",
    score: 38,
    department: "Cyber Security",
  },
  {
    name: "Amaka",
    score: 91,
    department: "Data Science",
  },
];

students.push({
  name: "Emeka",
  score: 64,
  department: "Computer Science",
});

function calculateAverageScore(studentList) {
  let totalScore = 0;
  for (let i = 0; i < studentList.length; i++) {
    totalScore += studentList[i].score;
  }
  return totalScore / studentList.length;
}

function displayStudentDetails(student) {
  let status = student.score >= 50 ? "Passed" : "Failed";
  console.log(
    `Name: ${student.name} | Department: ${student.department} | Score: ${student.score} | Status: ${status}`
  );
}

console.log("ALL STUDENTS AND THEIR SCORES");
for (let i = 0; i < students.length; i++) {
  displayStudentDetails(students[i]);
}

let passedStudents = students.filter(function (student) {
  return student.score >= 50;
});

let failedStudents = students.filter(function (student) {
  return student.score < 50;
});

let studentNames = students.map(function (student) {
  return student.name;
});

console.log("\nSTUDENTS WHO PASSED");
for (let i = 0; i < passedStudents.length; i++) {
  console.log(`${passedStudents[i].name} (${passedStudents[i].score})`);
}

console.log("\nSTUDENTS WHO FAILED");
for (let i = 0; i < failedStudents.length; i++) {
  console.log(`${failedStudents[i].name} (${failedStudents[i].score})`);
}

let averageScore = calculateAverageScore(students);
console.log(`\nCLASS AVERAGE SCORE`);
console.log(`Average Score: ${averageScore.toFixed(2)}`);

console.log("\nLIST OF STUDENT NAMES");
console.log(studentNames);