// let amount = Number(prompt("enter your amount"))
// let discount = 0;
// if (amount >= 10000) {
//     discount = amount * 20 / 100;
//     console.log(discount)
// }
// if (amount >= 5000) {
//     discount = amount * 10 / 100;
//     console.log(discount);

// } else {
//     discount = 0;
//     console.log(discount);

// let bill=Number(prompt("enter your bill"))
//  let unit=0;
//  if (bill>0){
//    unit=bill*10
//  } if(bill>=100){
//     unit=bill*15
// } if(bill>=200){
//     unit=bill*20
//  }
//  console.log(bill);
//  consgole.log(unit);
// let eng = Number(prompt("enter your english marks"));
// let math = Number(prompt("enter your math marks"));
// let computer = Number(prompt("enter your computer marks"));
// let total = eng + math + computer;
// let percentage = total / 300 * 100;
// let grade;

// if (eng < 40 || math < 40 || computer < 40) {
//     grade = "Fail";
// } else if (percentage >= 90) {
//     grade = "A+";
// } else if (percentage >= 80) {
//     grade = "A";
// } else if (percentage >= 70) {
//     grade = "B";
// } else if (percentage >= 60) {
//     grade = "C";
// } else if (percentage >= 50) {
//     grade = "D";
// } else {
//     grade = "Fail";
// }

// console.log("Total:", total);
// console.log("Percentage:", percentage);
// console.log("Grade:", grade);
// let available= 50000;
// let withdraw=Number(prompt("enter your withdraw amount multiples of 500"))
// if (withdraw > 50000)
//     {
//     console.log("insufficient balance");
// }
// else if (withdraw <= 0){
//     console.log("invalid amount");
// } 
// else if (withdraw %500 ==0){
//     console.log("allow to withdraw");   
// }
// else if (withdraw %500 !==0){
//     console.log("please enter multiples of 500");  
// }
// console.log(withdraw);
// let bill = Number(prompt("enter your number"))

// let membership = prompt("you have a membership card yes or no")
// let discount;
// if (bill>=5000){
//     discount = bill * 15 / 100;
//     console.log("discount is 15%")
// }
// if (membership === "yes") {
//     if (bill >= 2000) {
//         discount = bill * 20 / 100;
//         console.log("discount is 5%");
//     }
// }else if(membership === "no") {
//         console.log("no menbership card no discount");
//     }
//     else if (bill <= 2000) {
//         console.log("no discount");
//     }
//     console.log(bill);
//     discount = bill - discount;
//     console.log(discount);  
//     let age = Number(prompt("enter your age"))
// let day = prompt("enter the day of the week");
// let amount;
// if (question == "1") {
// if (age<5){
//     amount=0;
//     console.log("free ticket");
// }
// else if (age<=12){
//     amount=300;
//     console.log("ticket price is 300");
// }
// else if (age>12 && age<=59){
//     amount=600;
//     console.log("ticket price is 600");
// }
// else if (age>=60){
//     amount=400; 
//     console.log("you are a senior citizen, ticket price is 400");
// }
// if(day=="wednesday"){
    // amount=amount-(amount*20/100);
    // console.log("20% discount on wednesday");

//console.log("final ticket price is", amount);
//console.log(amount);

// let data = Number(prompt("How much data do you need?"));
// let packageName;
// let packagePrice;
// if (data <= 5) {
//     packageName = "Basic";
//     packagePrice = 300;
// }
// else if (data <= 15) {
//     packageName = "Standard";
//     packagePrice = 600;
// }
// else if (data <= 30) {
//     packageName = "Premium";
//     packagePrice = 1000;
// }
// else {
//     packageName = "No package available";
//     packagePrice = 0;
// }

// console.log("Package:", packageName);
// console.log("Price:", packagePrice);
// console.log("Your data usage:", data, "GB");
//  let salary= Number (prompt("enter your salary"))
//  let experience=Number (prompt("enter your experience"))
//  let bonus;
//  if(experience>=5){
//     salary= salary*20/100;
//     console.log("as your experience you will take 20% bonus")
    
//  }
//  else if(experience>=3 && experience<=4){
//     salary= salary*10/100;
//     console.log("as your experience you will take 10% bonus")
//  }
// else if(experience<3){
//     salary= salary*5/100;
//     console.log("as your experience you will take 5% bonus")}
//     else (salary<30000);
//         console.log("no bonus");
    
//  console.log(salary);
//  console.log(experience);
//  console.log(bonus);
// let bill = Number(prompt("enter your bill"))
// let city = prompt("enter your city")
// let diliviryCharge;
// if (city === "karachi") {
//     diliviryCharge=50;
//     console.log("your diliviry charge is 50 because you are from karachi");
// }
// else if(bill>5000){
//     diliviryCharge= 0;
//     console.log("your diliviry charge is free because your bill is 5000 or more");
// }
// else if(bill>2500&&bill<5000){
//     diliviryCharge=150;
//     console.log("your diliviry charge is 150 because your bill is between 2500 and 5000");
// }
// else if(bill<2500){
//     diliviryCharge=250;
//     console.log("your diliviry charge is 250 because your bill is less than 2500");
// }
// console.log("your bill is", bill);
// console.log("your diliviry charge is", diliviryCharge);
// console.log("your total bill is", bill+diliviryCharge); 
// console.log(city);
// let age = Number(prompt("enter your age"));
// let income = Number(prompt("enter your income"));
// let jobexperience = Number(prompt("enter your job experience"));
// let loanAmount;

// if (age > 21 && income > 100000 && jobexperience > 2) {
//     loanAmount = 1000000;
//     console.log("you are eligible for loan amount of 1000000");
// } else if (age > 21 && income > 50000 && jobexperience > 2) {
//     loanAmount = 500000;
//     console.log("you are eligible for loan amount of 500000");
// } else {
//     loanAmount = 0;
//     console.log("you are not eligible for a loan");
// }

// console.log("loan amount:", loanAmount);
// console.log("age:", age);
// console.log("income:", income);
// console.log("job experience:", jobexperience);
// let mobileprice=45000;
// let sellprice=52000;
// let profit=sellprice-mobileprice;
// let profitpercentage=(profit/mobileprice)*100;
// console.log("profit",profit);
// console.log("profit percentage",profitpercentage);
// let rupees=5000;
// let food=rupees*20/100;
// let transport=rupees*15/100;
// let expenses=food+transport;
// let remaining=rupees-expenses;
// console.log("total expenses",expenses);
// console.log("remaining amount",remaining);
// console.log("food expenses",food);
// console.log("transport expenses",transport);
// let CarDistance=1800;
// let time=60*3;
// let speed=CarDistance/time;
// console.log("speed of the car is",speed,"km/h");
// let age=Number(prompt("enter your age"))
// let after15years=age+15;
// console.log("your age after 15 years will be",after15years);
let number=Number(prompt("enter your number"))
if(number>0){
    console.log("the number is positive");
}
else if(number<0){
    console.log("the number is negative");
}
else{
    console.log("the number is zero");
}