
//COLDRINK SHOP

var getUservalue = prompt("ENTER COLDRINK NAME")

if (getUservalue == "fizzup") {
    var amount = 180;
    alert(`price ${amount}`)
} else if (getUservalue == "colanext") {
    var amount = 200;
    alert(`price ${amount}`)
} else if (getUservalue == "pakola") {
    var amount = 160;
    alert(`price ${amount}`)
} else  {
alert("This drink is not available")
}


// STUDENT MARKS 

var marks = Number(prompt("Enter your marks"))
var attendance = Number(prompt("Enter your attendance percentage"))

if(marks ==80 && attendance == 75){
    alert("Your grade is A*")
}else if(marks ==70 && attendance == 60){
    alert("your grade is A")
}else if(marks ==60 && attendance == 50){
    alert("your grade is B")
}else if(marks ==40 && attendance == 40){
    alert("your grade is U")
}