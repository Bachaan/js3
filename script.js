let userName = prompt("შეიყვანეთ თქვენი სახელი:").trim();
document.write("გამარჯობა, " + userName.toUpperCase() + "! შენს სახელში არის " + userName.length + " ასო.<br>");
let hasLetterA = userName.toLowerCase().includes("a");
console.log("შეიცავს ასო 'a'-ს:", hasLetterA);
let luckyNumber = Math.floor(Math.random() * 10) + 1;
document.write("შენი იღბლიანი რიცხვია: " + luckyNumber + "<br>");
let userNumber = parseFloat(prompt("შეიყვანეთ რიცხვი:"));

if (isNaN(userNumber)) {
    document.write("ეს რიცხვი არ არის");
} else {
    let result = Math.round(Math.sqrt(userNumber));
    document.write("რიცხვის დამრგვალებული კვადრატული ფესვია: " + result);
}
