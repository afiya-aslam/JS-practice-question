// 1
var num1 = 1;
var num2 = 2;
var sum = num1 + num2;
document.write("Sum of 1 and 2 is "(sum));

// 2
var sub = num1 - num2;
document.write("subtraction of 1 and 2 is "(sub));
var multiply = num1 * num2;
document.write("product of 1 and 2 is "(multiply));
var div = num1 / num2;
document.write("division of 1 and 2 is "(div));
var modulus = num1 % num2;
document.write("modulus of 1 and 2 is "(modulus));

// 3
var num;
document.write("Value after variable declaration is" + num + "<br>");
num = 5;
document.write("Initial value: "+ num + "<br>");
num++;
document.write("Value after increment is: " + num + "<br>");
num = num + 7;
document.write("Value after addition is: " + num + "<br>");
num--;
document.write("Value after deccrement is: " + num + "<br>");
num = num % 3;
document.write("The remainder is: " + num);

// 4
var ticketPrice = 600;
var noOfTickets = 5;
var totalCost = ticketPrice * noOfTickets;
document.write("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR");

// 5
var table = 2;
document.write("Table of 2" + "<br>");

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
var celsius = 25;
var convertFaren = (celsius * 9 / 5) + 32;
document.write(celsius + "°C is " + convertFaren + "°F<br>");

var faren = 70;
var convertCelsius = (faren - 32) * 5 / 9;
document.write(faren + "°F is " + convertCelsius + "°C");

// 7
var item1 = 650;
var quantity1 = 3;
var item2 = 100;
var quantity2 = 7;
var shippingCharges = 100;

document.write("Price of item 1 is: " + item1 + "<br>");
document.write("Quantity if item 1 is: " + quantity1 + "<br>");

document.write("Price of item 2 is: " + item2 + "<br>");
document.write("Quantity if item 2 is: " + quantity2 + "<br>");

document.write("Shipping Charges is: " + shippingCharges + "<br>");

var total = (item1 * quantity1 + item2 * quantity2 + shippingCharges);
document.write("Total cost is " + total + " PKR");

// 8
var totalMarks = 100;
var obtainedMarks = 80;
var percent = (obtainedMarks / totalMarks * 100);

document.write("Total marks: " + totalMarks + "<br>");
document.write("Obtained marks: " + obtainedMarks + "<br>");
document.write("Percentage: " + percent + "<br>");

// 9 
var totalPKR = (10 * 104.80) + (25 * 28);
document.write("Total currency in PKR: " + totalPKR);

// 10
var operators = 2;
var totalOperator = ((operators + 5) * 10) / 2;

// 11
var currentYear = 2026;
var birthYear = 2010;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.write("They are either " + age1 + "or " + age2 + " years old");

// 12
var radius = 20;
var circumference = (2 * 3.142 * radius);
var area = (3.142 * radius ** 2);

document.write("Radius of circle is: " + radius);
document.write("The circumference is: " + circumference);
document.write("The area is: " + area);

// 13
var favSnack = "cookies";
var currentAge = 16;
var maxAge = 56;
var amountPerDay = 2;
var totalAmount = (maxAge - currentAge) * 365 * amountPerDay;

document.write("Favourite snack: " + favSnack);
document.write("Current age: " + currentAge);
document.write("Maximum age: " + maxAge);
document.write("Amount of snacks per day: " + amountPerDay);
document.write("You will need " + totalAmount + favSnack + "to last you until the ripe old age of " + maxAge);



