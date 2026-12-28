// function

// function greeting(){
//     console.log("Hello Pikachu Army, Kartik is Coming");
//     return 10;
// }
// function add(num1,num2,num3=0,num4=0){
//     const sum = num1+num2+num3+num4;
//     console.log(sum);
    
// }
// greeting();
// add(3,4);
// console.log(greeting());

// rest operator --> bahut saari value aa rahi usko catch karna hai
// function add(...num){
   
//     let sum =0;
//     for(let n of num){
//         sum+=n;
//     }
//     console.log(sum);
    
// }



// add(6,7);
// add(6,7,8);
// add(6,7,8,9);
// add(7,8,12,12,45,543,12);

// spread operator
// spread operator is used on  object or arrays for destructing of both and also addition of array
// const arr =[10,20,30,40];
// const arr2 =[30,70,90,10];

// const [first,second,...num] = arr;
// console.log(first,second,num);

// const arr3 =[...arr,...arr2];
// console.log(arr3);

// const user={
//     name:"kartik",
//     city:"hardoi",

// }
// const user2 ={
//     name: "Surabhi",
//     statte : "UP"
// }
// const user3={...user,...user2};
// console.log(user3);

// function expression
// const addNum = function(num1,num2){
//     return num1+num2;
// }
// console.log(addNum(2,5));

// --> yeh cheez error dedi -->ReferenceError: Cannot access 'addNum' before initialization
// baad me bulayo miyaaa
//     console.log(addNum(2,5));
// const addNum = function(num1,num2){
//     return num1+num2;
// }

// Arrow Function

// const addNum = (num1,num2) =>{
//     return num1+num2;
    
// }
// let arr =[10,20,30,40];
// arr.sort((a,b)=>a-b);

// agar sirf ek hi value return karani hai --> aur do paramter hai
// const addNum = (num1,num2) => num1+num2;
// // agar parameter bhiek hi hai ---> or return bhi sirf ek hi cheez deni hai
// // if we have single parameter , no need of this ()
// const Square = num=>num**2;

// console.log(addNum(3,4));
// console.log(Square(9));

// const greeting = ()=>{
//     let user ={
//         name:"Rohit",
//         age:20
//     }
//     return user;
// }
// const greeting = ()=>{
//     return{
//         name:"Rohit",
//         age:20
//     }
   
// }
// console.log(greeting());
// usne curly bracket dekha ussse laga ki andar se kuch return honga
// const greeting = ()=> ({name:"Rohit", age:20});
//   () iske and se yeh object return kar rha hu

// console.log(greeting());

// IIFE --> Immediate Invoked Function
// (function greeting(){
//     console.log("HELLO");
    
// })();

// (()=>{
//     console.log("hello");
    
// })();

// Callback Function

// function greet(){
//     console.log("hello kaise ho");
    
// }
// function dance(){
//     console.log("I am dancing");
    
// }
// function meet(Callback) {
//     console.log("I am going to meet someone");
//     // greet(); --> yaha pe aapne value ko  hardcode kardiya hai 
//     // hardcode nhi karna aapko usko reusable banana hai
//     // isse hamara function reusable ban jata hai
//     Callback();
//     // code hota jisko muje execute karana hotah
   
//     console.log("I have finished meeting");
    
    
// }

// meet(greet()); -->yaha pe pehle greet() fxn execute hua
// meet(greet);
// meet(dance);

// real world use case
// samajlo aapko zomata se 500-600 rupay ka koi bhi khane ka khareed da
// ab pehle wo aapsse payment mangega
// ek baar confirm ko khana bannne lagta hai

function ZomatoOrderplaced(){
    console.log("We have started preparing your food");
    
}
function BlinkitOrderplaced(){
    console.log("We have started packing your items");
    
}
function payment(amount,Callback) {
    console.log(`${amount} payment has initialized`);
    console.log("Payment is received");
    Callback();
    
    // GST
    // RIDER KO KITNa dena hai
    // company ko kitna bhejna
    
}
payment(500,BlinkitOrderplaced);
payment(500,ZomatoOrderplaced);