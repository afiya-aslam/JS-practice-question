// 1
var a = 10;
document.write("The value of a is " + a + "<br>");

document.write("the value of ++a is " + ++a + "<br>");
document.write("Now the value of a is " + a + "<br>");

document.write("the value of a++ is " + a++ + "<br>");
document.write("Now the value of a is " + a + "<br>");


document.write("the value of --a is " + --a + "<br>");
document.write("Now the value of a is " + a + "<br>");

document.write("the value of a-- is " + a-- + "<br>");
document.write("Now the value of a is " + a + "<br>");


// 2
var a = 2, b = 1;
var result = --a - --b + ++b + b--;

// at first --a = 2-1=1

// at sec --a - --b = (1-1) - (1-1) =
//                      0   -   0   = 0

// at third --a - --b + ++b
//         (0-1) - (0-1) + (-1+1) =
            // -1 + 1 + 0 = 0

// at fourth --a - --b + ++b + b--
//           -1 - (-1) + 0 + 0 = 0


// 3
var userInput = prompt("Enter your name");
console.log("Welcome " + userInput);

// 4
var num = prompt("Enter a number for table");

if (num === "" || num === null) {
    num = 5;
}

document.write(num + " x 1 = " + (num * 1) + "<br>");
document.write(num + " x 2 = " + (num * 2) + "<br>");
document.write(num + " x 3 = " + (num * 3) + "<br>");
document.write(num + " x 4 = " + (num * 4) + "<br>");
document.write(num + " x 5 = " + (num * 5) + "<br>");
document.write(num + " x 6 = " + (num * 6) + "<br>");
document.write(num + " x 7 = " + (num * 7) + "<br>");
document.write(num + " x 8 = " + (num * 8) + "<br>");
document.write(num + " x 9 = " + (num * 9) + "<br>");
document.write(num + " x 10 = " + (num * 10));

// 6
var sub1 = prompt("Enter first subject");
var sub2 = prompt("Enter second subject");
var sub3 = prompt("Enter third subject");

var totalMarks = 100;

var obtMarks1 = Number(obtMarks1);
var obtMarks2 = Number(obtMarks2);
var obtMarks3 = Number(obtMarks3);

var ObtMarks = (obtMarks1) + (obtMarks2) + (obtMarks3);
var total = totalMarks * 3;


var percentage1 = (obtMarks1 / totalMarks) * 100;
var percentage2 = (obtMarks2 / totalMarks) * 100;
var percentage3 = (obtMarks3 / totalMarks) * 100;

var percentage = (ObtMarks / totalMarks) * 100;

document.write("<table border='1'>");

document.write("<tr>");
document.write("<th> Subjects </th>");
document.write("<th> Total marks </th>");
document.write("<th> Obtained marks </th>");
document.write("<th> Percenatage </th>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + sub1 + "</td>");
document.write("<td>" + totalMarks + "</td>");
document.write("<td>" + obtMarks1 + "</td>");
document.write("<td>" + percentage1 + "</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + sub2 + "</td>");
document.write("<td>" + totalMarks + "</td>");
document.write("<td>" + obtMarks2 + "</td>");
document.write("<td>" + percentage2 + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + sub3 + "</td>");
document.write("<td>" + totalMarks + "</td>");
document.write("<td>" + obtMarks3 + "</td>");
document.write("<td>" + percentage3 + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<th></th>");
document.write("<th>" + total + "</th>");
document.write("<th>" + totalObtained + "</th>");
document.write("<th>" + percentage + "%</th>");
document.write("</tr>");

document.write("</table>");

