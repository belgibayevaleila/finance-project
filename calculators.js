// ----------------------
// 1. НАКОПЛЕНИЯ
// FV = P (1 + r)^t
// ----------------------

function calculateSavings(){

let P = parseFloat(document.getElementById("savingsP").value);
let r = parseFloat(document.getElementById("savingsR").value)/100;
let t = parseFloat(document.getElementById("savingsT").value);

let FV = P * Math.pow((1+r), t);

document.getElementById("savingsResult").innerHTML =
"Будущая стоимость: " + FV.toFixed(2) + " тг";
}



// ----------------------
// 2. КРЕДИТ
// PMT = P*r / (1-(1+r)^-n)
// ----------------------

function calculateLoan(){

let P = parseFloat(document.getElementById("loanP").value);
let r = parseFloat(document.getElementById("loanR").value)/100/12;
let n = parseFloat(document.getElementById("loanN").value);

let PMT = P*r/(1-Math.pow((1+r),-n));

document.getElementById("loanResult").innerHTML =
"Ежемесячный платеж: " + PMT.toFixed(2) + " тг";
}



// ----------------------
// 3. ИНВЕСТИЦИИ
// FV = P (1 + r)^t
// ----------------------

function calculateInvestment(){

let P = parseFloat(document.getElementById("investP").value);
let r = parseFloat(document.getElementById("investR").value)/100;
let t = parseFloat(document.getElementById("investT").value);

let FV = P * Math.pow((1+r), t);

document.getElementById("investResult").innerHTML =
"Прогноз капитала: " + FV.toFixed(2) + " тг";
}