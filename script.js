// Question 1
function q1() {
    var shirt = 1500;
    var trouser = 2500;
    var total = shirt + trouser;
    var disc = 0;

    if (total >= 3000) {
        disc = total * 10 / 100;
    }

    var finalBill = total - disc;

    document.getElementById("ans1").innerHTML = 
        "Original Bill: Rs. " + total + "<br>" +
        "Discount: Rs. " + disc + "<br>" +
        "Final Payable: Rs. " + finalBill;
}

// Question 2
function q2() {
    var comp = Number(prompt("Enter Computer marks out of 100:"));
    var math = Number(prompt("Enter Math marks out of 100:"));
    var eng = Number(prompt("Enter English marks out of 100:"));

    var total = comp + math + eng;
    var per = (total / 300) * 100;
    var status = "";

    if (per >= 50) {
        status = "Pass";
    } else {
        status = "Fail";
    }

    document.getElementById("ans2").innerHTML = 
        "Total Marks: " + total + "<br>" +
        "Percentage: " + per.toFixed(1) + "%<br>" +
        "Result: " + status;
}

// Question 3
function q3() {
    var units = Number(prompt("Enter consumed units:"));
    var bill = 0;

    if (units <= 100) {
        bill = units * 10;
    } else {
        bill = (100 * 10) + ((units - 100) * 15);
    }

    document.getElementById("ans3").innerHTML = 
        "Consumed Units: " + units + "<br>" +
        "Total Bill: Rs. " + bill;
}

// Question 4
function q4() {
    var bal = 20000;
    var amount = Number(prompt("Enter amount to withdraw:"));

    if (amount > 0 && amount <= bal) {
        bal = bal - amount;
        document.getElementById("ans4").innerHTML = "Withdrawal successful. Remaining Balance: Rs. " + bal;
    } else {
        document.getElementById("ans4").innerHTML = "Error: Invalid amount or low balance.";
    }
}

// Question 5
function q5() {
    var n = Number(prompt("Enter a number for table:"));
    var text = "";

    for (var i = 1; i <= 10; i++) {
        text = text + n + " x " + i + " = " + (n * i) + "<br>";
    }

    document.getElementById("ans5").innerHTML = text;
}

// Question 6
function q6() {
    var age = Number(prompt("Enter customer age:"));
    var student = prompt("Are you a student? (yes or no)");
    var price = 0;
    var discount = 0;

    if (age < 12) {
        price = 300;
    } else if (age >= 12 && age <= 59) {
        price = 600;
        if (student == "yes" || student == "Yes") {
            discount = price * 10 / 100;
        }
    } else {
        price = 400;
    }

    var finalPrice = price - discount;

    document.getElementById("ans6").innerHTML = 
        "Ticket Price: Rs. " + price + "<br>" +
        "Discount: Rs. " + discount + "<br>" +
        "Final Cost: Rs. " + finalPrice;
}

// Question 7
function q7() {
    var salary = Number(prompt("Enter basic salary:"));
    var rating = Number(prompt("Enter rating (1-5):"));
    var service = Number(prompt("Enter years of service:"));
    var bonus = 0;

    if (rating == 5 && service >= 5) {
        bonus = salary * 20 / 100;
    } else if (rating == 4 && service >= 3) {
        bonus = salary * 15 / 100;
    } else if (rating == 3 && service >= 2) {
        bonus = salary * 10 / 100;
    } else {
        bonus = 0;
    }

    var finalSalary = salary + bonus;

    document.getElementById("ans7").innerHTML = 
        "Basic Salary: Rs. " + salary + "<br>" +
        "Bonus: Rs. " + bonus + "<br>" +
        "Final Salary: Rs. " + finalSalary;
}

// Question 8
function q8() {
    var order = Number(prompt("Enter food order amount:"));
    var km = Number(prompt("Enter distance in km:"));
    var charges = 0;

    if (order >= 2000) {
        if (km <= 5) {
            charges = 0;
        } else {
            charges = (km - 5) * 20;
        }
    } else {
        if (km <= 5) {
            charges = 100;
        } else {
            charges = 100 + ((km - 5) * 20);
        }
    }

    var total = order + charges;

    document.getElementById("ans8").innerHTML = 
        "Order Amount: Rs. " + order + "<br>" +
        "Delivery Charges: Rs. " + charges + "<br>" +
        "Total Bill: Rs. " + total;
}

// Question 9
function q9() {
    var limit = 50000;
    var withdrawn = 0;

    while (withdrawn < limit) {
        var rem = limit - withdrawn;
        var req = Number(prompt("Remaining limit: " + rem + ". Enter amount (0 to stop):"));

        if (req == 0) {
            break;
        } else if (req < 0) {
            alert("Negative amount not allowed!");
        } else if (req > rem) {
            alert("Exceeds remaining limit!");
        } else {
            withdrawn = withdrawn + req;
        }
    }

    document.getElementById("ans9").innerHTML = 
        "Total Withdrawn: Rs. " + withdrawn + "<br>" +
        "Remaining Limit: Rs. " + (limit - withdrawn);
}

// Question 10
function q10() {
    var totalRev = 0;
    var output = "";
    var count = 1;

    while (true) {
        var hrs = Number(prompt("Enter parked hours for vehicle " + count + " (0 to exit):"));
        if (hrs == 0) {
            break;
        }
        if (hrs < 0) {
            alert("Invalid hours");
            continue;
        }

        var fee = 0;
        if (hrs <= 2) {
            fee = hrs * 50;
        } else if (hrs <= 5) {
            fee = (2 * 50) + ((hrs - 2) * 30);
        } else {
            fee = (2 * 50) + (3 * 30) + ((hrs - 5) * 20);
        }

        totalRev = totalRev + fee;
        output = output + "Vehicle " + count + " Fee: Rs. " + fee + "<br>";
        count++;
    }

    document.getElementById("ans10").innerHTML = 
        output + "<b>Total Parking Revenue: Rs. " + totalRev + "</b>";
}

// Question 11
function q11() {
    var fee = 100000;
    var per = Number(prompt("Enter percentage:"));
    var inc = Number(prompt("Enter monthly family income:"));
    var schPer = 0;

    if (per >= 90 && inc < 50000) {
        schPer = 100;
    } else if (per >= 80 && inc < 70000) {
        schPer = 50;
    } else if (per >= 70 && inc < 40000) {
        schPer = 25;
    } else {
        schPer = 0;
    }

    var schAmount = fee * schPer / 100;
    var remFee = fee - schAmount;

    document.getElementById("ans11").innerHTML = 
        "Scholarship: " + schPer + "%<br>" +
        "Scholarship Amount: Rs. " + schAmount + "<br>" +
        "Remaining Fee Payable: Rs. " + remFee;
}

// Question 12
function q12() {
    var stock = 100;
    var price = 500;
    var sold = 0;
    var rev = 0;
    var msg = "";

    while (stock > 0) {
        var qty = Number(prompt("Stock left: " + stock + ". Enter quantity to buy (0 to exit):"));

        if (qty == 0) {
            break;
        } else if (qty < 0) {
            alert("Negative quantity rejected.");
        } else if (qty > stock) {
            alert("Not enough stock available.");
        } else {
            var bill = qty * price;
            stock = stock - qty;
            sold = sold + qty;
            rev = rev + bill;
            msg = msg + "Sold " + qty + " units - Bill: Rs. " + bill + "<br>";
        }
    }

    document.getElementById("ans12").innerHTML = 
        msg + "<br>" +
        "Total Units Sold: " + sold + "<br>" +
        "Remaining Stock: " + stock + "<br>" +
        "Total Revenue: Rs. " + rev;
}

// Question 13
function q13() {
    var totalHospitalRev = 0;
    var pNum = 1;
    var list = "";

    while (true) {
        var days = Number(prompt("Enter admitted days for patient " + pNum + " (0 to stop):"));
        if (days == 0) {
            break;
        }
        if (days < 0) {
            alert("Invalid days");
            continue;
        }

        var room = prompt("Enter room type (General, Semi-Private, Private):");
        var rate = 0;

        if (room == "General" || room == "general") {
            rate = 2000;
        } else if (room == "Semi-Private" || room == "semi-private") {
            rate = 3500;
        } else if (room == "Private" || room == "private") {
            rate = 5000;
        }

        var bill = days * rate;

        var test = prompt("Medical tests included? (yes/no)");
        if (test == "yes" || test == "Yes") {
            bill = bill + 1500;
        }

        var med = prompt("Medicines included? (yes/no)");
        if (med == "yes" || med == "Yes") {
            bill = bill + 2000;
        }

        var emg = prompt("Emergency service included? (yes/no)");
        if (emg == "yes" || emg == "Yes") {
            bill = bill + 3000;
        }

        totalHospitalRev = totalHospitalRev + bill;
        list = list + "Patient " + pNum + " Bill: Rs. " + bill + "<br>";
        pNum++;
    }

    document.getElementById("ans13").innerHTML = 
        list + "<br><b>Hospital Total Revenue: Rs. " + totalHospitalRev + "</b>";
}

// Question 14
function q14() {
    var pkg = 10;
    var used = 0;

    for (var d = 1; d <= 30; d++) {
        if (used >= pkg) {
            alert("Package exhausted!");
            break;
        }

        var left = pkg - used;
        var daily = Number(prompt("Day " + d + " (Left: " + left + " GB). Enter usage in GB:"));

        if (daily < 0) {
            alert("Negative usage not allowed.");
            d--;
        } else if (daily > left) {
            alert("Usage exceeds remaining package.");
            d--;
        } else {
            used = used + daily;
        }
    }

    var remData = pkg - used;
    var cat = "";

    if (used < 5) {
        cat = "Low Usage";
    } else if (used >= 5 && used <= 8) {
        cat = "Moderate Usage";
    } else if (used > 8 && used < 10) {
        cat = "High Usage";
    } else {
        cat = "Package Exhausted";
    }

    document.getElementById("ans14").innerHTML = 
        "Total Data Consumed: " + used + " GB<br>" +
        "Remaining Data: " + remData + " GB<br>" +
        "Category: " + cat;
}

// Question 15
function q15() {
    var marks = [];
    var sum = 0;
    var exc = 0;
    var vGood = 0;
    var good = 0;
    var fail = 0;
    var report = "";

