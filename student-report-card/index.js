var stdName = prompt("Enter your name");
var stdClass = prompt("Enter your class");
var rollNum = prompt("Enter your roll number");
var noOfSubjects = prompt("Enter your total number of subjects");

var sub1 = prompt("Enter first subject name");
var obtMarks1 = prompt("Enter first subject obtained marks");

var sub2 = prompt("Enter second subject name");
var obtMarks2 = prompt("Enter second subject obtained marks");

var sub3 = prompt("Enter third subject name");
var obtMarks3 = prompt("Enter third subject obtained marks");

obtMarks1 = Number(obtMarks1);
obtMarks2 = Number(obtMarks2);
obtMarks3 = Number(obtMarks3);

var maxTotalMarks = Number(noOfSubjects) * 100;
var totalObtMarks = obtMarks1 + obtMarks2 + obtMarks3;
var percentage = (totalObtMarks / maxTotalMarks) * 100;



document.write("Student's Name: " + stdName + "<br>");
document.write("Class: " + stdClass + "<br>");
document.write("Roll Number: " + rollNum + "<br>");
document.write("Total Subjects: " + noOfSubjects + "<br>");

document.write(sub1 + ": " + obtMarks1 + "<br>");
document.write(sub2 + ": " + obtMarks2 + "<br>");
document.write(sub3 + ": " + obtMarks3 + "<br>");

document.write("Total Marks Obtained: " + totalObtMarks + "<br>");
document.write("Maximum Total Marks: " + maxTotalMarks + "<br>");
document.write("Percentage: " + percentage + "<br>");


if (percentage >= 50)
{
     document.write("Examination Result: Pass");
}
else {
      document.write("Examination Result: Fail");
}