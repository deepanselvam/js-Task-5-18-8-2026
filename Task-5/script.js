let name = "Deepan raja";
let age = 23;
let department = "EEE";
let cgpa = 8.6;

// Using normal concatenation
console.log("Name: " + name + ", Age: " + age + ", Department: " + department + ", CGPA: " + cgpa);

// Using template literals
console.log(`Name: ${name}, Age: ${age}, Department: ${department}, CGPA: ${cgpa}`);



//Task-2

let a=20;
let b=10;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);

//Task-3
// let age1=Number(prompt("enter your age"))

if(age>=18){
    console.log("Eligible to vote");
}
else{
    console.log("Not eligible");
    
}

//Task-4

let mark=Number(prompt("Enter mark"))

if(mark>=90 && mark<=100){
    console.log("A");
}
else if(mark>=80){
    console.log("B");
}
else if(mark>=70){
    console.log("C");
}
else if(mark>=60){
    console.log("D");
}
else{
    console.log("Fail");
}

//Task-5
correctUsername = "admin"
correctPassword = "1234"

username=prompt("enter the user name");
userpassword=Number(prompt("enter the number"));

if(correctUsername===username && correctPassword==userpassword){
    console.log("Login sucessful");
}
else if(username!==correctUsername && userpassword!==correctPassword){
    console.log("Invalid Credentials");
}
else if(username!==correctUsername) {
    console.log("Invalid username");
}

else if(userpassword!==correctPassword){
    console.log("Invalid password");
}

//Task-6
balance=10000;
let withdraw=Number(prompt("enter withdraw amount"));

if(withdraw<0){
    console.log("Amount must be great than 0");
}
else if(withdraw>10000){
    console.log("Amount cannot exceed balance");
}
else if(withdraw%100!==0){
   console.log("Amount must be a multiple of 100");
}
else{
    balance=balance-withdraw
    console.log(`withdraw sucessful, balance:${balance}Rs`);
}


//Task-7
TableNumber=Number(prompt("enter which table you want"));

for(i=0;i<=10;i++){
   let result=i*TableNumber;
    console.log(`${TableNumber}x${i}=${result}`);
}

//Task-8
let num = 12345;
let reversed = 0;

for (; num > 0; num = Math.floor(num / 10)) {
    let digit = num % 10;
    reversed = reversed * 10 + digit;
}

console.log(reversed);

//Task-9
let correctOTP = 1234;
let attempts = 0;
let verified = false;

while (attempts < 3) {
    let enteredOTP = Number(prompt("Enter OTP"));
    attempts++;

    if (enteredOTP === correctOTP) {
        console.log("OTP verified");
        verified = true;
        break;
    } 
    else {
        console.log("try again");
    }
}

if (!verified) {
    console.log("Account blocked");
}

//Task-10
function calculateSalary(basicSalary, bonus){
    return basicSalary+bonus;
}
console.log(calculateSalary(30000,5000));
 

//Task-11
let add=(a,b)=>{
    console.log(a+b);
}

let subtract=(a,b)=>{
    console.log(a-b);
}

let multiply=(a,b)=>{
    console.log(a*b);
}

let divide=(a,b)=>{
    console.log(a/b);
}

add(10,5);
subtract(5,3);
multiply(15,25);
divide(10,30);


//Task-12
let checkEligibility=(age, height, weight)=>{
    if(age>=21 && height>=170 && weight>=70){
        console.log("Eligible");
    }
    else{
        console.log("Not eligible");
    }
}
checkEligibility(23,160,80);
checkEligibility(23,180,80);


//Task-13
let cart=["Laptop","Mouse","Keyboard"];

// add at last
cart.push("Monitor");
console.log(cart);

// remove spesific number
cart.splice(cart.indexOf("Mouse"), 1);
console.log(cart);


// add at first
cart.unshift("Headset");
console.log(cart);

//Remove last item
cart.pop();
console.log(cart);

//Print final cart
console.log(cart);



//Task-15
let arr = [1, 2, 3, 2, 4, 1, 5];

let unique = arr.filter((num, index) => arr.indexOf(num) === index);
console.log(unique); // [1, 2, 3, 4, 5]



//Task-16
let employees = [
  {name: "Arun", salary: 30000},
  {name: "Bala", salary: 50000},
  {name: "Kumar", salary: 25000},
  {name: "Ravi", salary: 70000}
];

let highEarners = employees.filter(emp => emp.salary >= 40000);
console.log(highEarners);


//Task-17
let updatedSalaries = employees.map(emp => {
    if (emp.salary < 40000) {
        return { name: emp.name, salary: emp.salary + 5000 };
    }
     else {
        return { name: emp.name, salary: emp.salary + 10000 };
    }
});

console.log(updatedSalaries);

//Task-18
let totalSalary = employees.reduce((total, emp) => total + emp.salary, 0);
console.log(totalSalary);


//Task-19
// Using some()
let hasHighEarner = employees.some(emp => emp.salary > 100000);
console.log(hasHighEarner); 

// Using every()
let allAboveMin = employees.every(emp => emp.salary >= 20000);
console.log(allAboveMin); 