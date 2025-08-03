//named function
function myName(firstname,lastName) {
    console.log('My name is ' + firstname + lastName);
}
myName('John', 'Doe');

//arrow function withparams
const add = (a, b) => a + b;

console.log(add(3, 5));

//arrow function withoutparams;

const printName = () => {
    console.log('hi my name is silma subah');
}

printName();

//arrow function withSingleparams;
const square = x => x * x;
console.log(square(4));

//arrow function withMultipleparams;
const gfg = (x, y, z) => {
    console.log(x + y + z)
}

gfg(10, 20, 30);

//arrow function withDefaultparams;
const defa = (x, y, z=7) => {
    console.log(x + y + z)
}

defa(10, 20);

//arrow with  Return Object Literals
const schl = (fname, lname) => ({
    firstname: fname,
    lastName: lname
   
})
console.log(schl("Pankaj", "Bind"));
//Async Arrow Functions
const fetchdata = async () => {
    const data = await fetch('https://api.example.com/data');
    return data.json();
}
//immediately Invoked Function Expression(IIFE)
(() => {
    console.log('this runs immediately');
})();
//callback function
function num(n, double) {
    return double(n);
}
const double =(n)=> n * 2;

console.log(num(5,double));

//callback function
function greet(name, bye) {
    console.log('Hello this is ' + name);
    bye();
}
function bye() {
    console.log("Good bye");
}
greet('Rokhsana', bye);

// Callbacks for Asynchronous Execution
console.log("Start");
setTimeout(() => {
    console.log('This will execute later');
}, 1000)
console.log('End');

// Callbacks in Functions Handling Operations
function calc(a, b, callback) {
    return callback(a, b);
}
function eadd(x, y) {
    return x + y;
}
function multi(a, b) {
    return a * b;
}
console.log(calc(3, 4, eadd));
console.log(calc(4, 5, multi));

// Callbacks in Event Listeners
document.getElementById("myButton").addEventListener("click", function () {
    console.log("Button clicked!");
});
// callbacks in api call
function getData(handle) {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
        .then(response => response.json())
        .then(data => handle(data))
        .catch(error => console.error("Error:", error));
}

function handle(data) {
    console.log("Fetched Data:", data);
}

getData(handle);


// callback hell
function step1(callback) {
    setTimeout(() => {
        console.log("Step 1 completed");
        callback();
    }, 1000);
}

function step2(callback) {
    setTimeout(() => {
        console.log("Step 2 completed");
        callback();
    }, 1000);
}

function step3(callback) {
    setTimeout(() => {
        console.log("Step 3 completed");
        callback();
    }, 1000);
}

step1(() => {
    step2(() => {
        step3(() => {
            console.log("All steps are completed");
        })
    });
});

//  Error Handling Issues in Callbacks

function divide(a,b,callback){
    if (b == 0) {
        callback(new Error("Cannot divide by zero"), null);
    } else {
        callback(null, a / b);
    }
}

function result(error, result) {
    if (error) {
        console.log("Error :", error.message);
    } else {
        console.log("Result :", result);
    }
}

divide(10, 2, result);
divide(10, 0, result);


//fixing callback hell
function step1() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 1 completed");
            resolve();
        }, 1000);
    });
}

function step2() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 2 completed");
            resolve();
        }, 1000);
    });
}

function step3() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 3 completed");
            resolve();
        }, 1000);
    });
}

step1()
    .then(step2)
    .then(step3)
    .then(() => console.log("All steps completed"));


// async await a better cleaner way to approach this code
async function processSteps() {
    await step1();
    await step2();
    await step3();
    console.log("All steps completed");
}

processSteps();

