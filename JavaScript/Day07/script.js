// Scope and Closure , Higher Order Function
// Global , Functional , Block

// Global --> Accessible to Everyone  
// let , const --> respect evry scope
// but var don't respect blocks scope
// let a = 10;
// const b = 20;

// if(true){
//     let d = 23; // Block Scope --> accessible only to that Block
//     console.log(b);
//     var e =34;
// }
// console.log(e);


// function greet(){
//     let c =30;  // Function Scope --> accesible only to that fxn
// console.log(a);
// console.log(c);
// }

// greet();

// pehle apne wale scope me dudenga 
// agar present ko shi hai
// agar nhi toh bahar wale ko dhekenga

// let global = 30;
// function greet(){
//     let global = 40;
//     function meet(){
//      console.log(global);
//     }
//     meet();
// } 
// greet();

// function createCounter() {
//     let count = 0;
//     function increment() {
//         count++;
//         return count;

//     }
//     return increment;
// }

// const counter = createCounter();
// console.log(counter());
// how can you access the count variable beacuse it is inside
// createCounter() fxn but  here it is accessible
// it is happening because of Closure

// garbage collector -->yeh heap ki memory clean karta hai
// yhe jab code run hota hai toh samjho thoda code run hua phir code ko beech me stop
// KARTa hai phir garbage collector chalna start kartA HAI(matlaab heap se memory kofree karana)
// thoda chalta phir thoda ruk jatta phir gb chalta phir gb ruta phir code hota hai
// thoda code run hua phir gb phir thoda code run hua phir gb
// reason --> JS is  single-threaded

// bts of clousure--> wo usse variabl ko stack se utha kar heap me le jaata hai uska acees apne pass rakta hai
// Closure = A function that remembers variables from its outer scope even after the outer function has finished executing.

// private
// let balance = 500;


// let user = {
//     deposit: function(amount){
//         if(typeof amount==="number" && amount>0){
//         balance+=amount;
//         return balance;
//         }
//     },
//     withdraw: function(amount){
//         if(typeof amount==="number" && amount>0 && balance>=amount){
//         balance-=amount;
//         return balance;
//         }
//     },
//     getBalance: function(){
//         return balance;
//     }
    
// }

// balance="Rohit"

// user.balance="Rohit";
// console.log(user.getBalance());
// console.log(user.deposit("2sa00"));
// console.log(user.deposit(500));

// method ko access(function)
// balance: usko directly access na kar paye 


//  function createBankAccount(){

//     let balance = 500;
    
//     const user = {   
//         deposit: function(amount){
//             if(typeof amount==="number" && amount>0){
//             balance+=amount;
//             return balance;
//             }
//         },
//         withdraw: function(amount){
//             if(typeof amount==="number" && amount>0 && balance>=amount){
//             balance-=amount;
//             return balance;
//             }
//         },
//         getBalance: function(){
//             return balance;
//         }
    
// }
//         return user;
// };

// const customer = createBankAccount();
// console.log(customer.deposit(200));
// console.log(customer.getBalance());
// ki yeh jo aaapka variable hai usko private bana sakta hai

// Higher Order Function --> **A higher-order function is a function that either:**

// 1. **Takes a function as an argument**, OR
// 2. **Returns a function as a result**

// function double(){
//     function execute(){
//         console.log("HEllo");
//     }
//     return execute;
// }
// const n = double();
// n();

function double(value){
    return function execute(num){
       return num*CSSMathValue;
    }
    
}
const n = double(20);
console.log(n(5));



