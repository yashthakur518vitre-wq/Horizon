// Lecture 3 wala portion thoda chor diya hai kyuki usme 
// theoritical jyada tha 
// date ;- 13/12/26 --> Aman ka Birthday

// Arithmetic Operator --> + , - , / , * , % , ** .
// Assignment Operator --> = , (compund assignment)--> += , -= , *= , /= , %= , **= 
// Comparison Operator --> > , < , >= , <= , == (loose equality) , === (strict equality)


// == (Loose Equality): Compares two values for equality after performing type coercion 
// (automatic type conversion). AVOID THIS OPERATOR. It has complex rules and can lead 
// to very confusing bugs. code JavaScript


// === (Strict Equality): Compares two values for equality without performing type 
// coercion. It checks if both the value AND the type are identical.
//  ALWAYS PREFER THIS OPERATOR. code JavaScript

// === -->pehle type check karenga phir uske baad wo compare karenga 

// Type Conversion

// let a = "121ac";
// let b = Number(a);
// console.log(b , typeof b);
// // tyoeof NaN --> Number

let  c = 2/0;
console.log(c);

let d = 0/0;
console.log(d);

let e= 4/0;
console.log(e);

let p = c / e;
console.log(p);


// Number to String
let a = 10;
let b = String(a);
console.log(b , typeof b);

// Boolean to Number 
//  true -->  1 or false --> 0

//Boolean to String
let flag = true;
let f = String(flag);
console.log(f);

// Null and Undefined 
console.log(Number(null)); // null --> 0
console.log(Number(undefined));

// Who defines Javascript Rules --> ECMA Script 

// computer science ka Challenge

let x = 0.1;
let y = 0.2;
let z = x+y;
console.log(z===0.3);
// Reason -->Conversion of Decimal into Binary and Reverse of it as well
// so due we compare approximate result of it instead actual values
// https://app.notion.com/p/Lecture-04-27b3a78e0e228099a515cf3dd04dd9ac

// Solution -->String considered karke solve karo

// 1. null is loosely equal to undefined only 
console.log(null==undefined);
console.log(null===undefined);
console.log(null===false);
console.log();

// 2. >,<,>=,<= (null --> number) here null is converted into number , null becomes 0
// Similiarly (undeifned --> NaN) here undefined is converted into NaN
// yeh wale operation into number banane ki koshish karenge 
console.log(null>=0);
console.log(null<=0);
console.log(null<0);
console.log(null>0);
console.log(null>=undefined);
console.log(Number(undefined)===Number(undefined));
console.log();
console.log(NaN===NaN);

// String Comparison ka kuch gyan
// String ka comparison kuch lexographically wala logic lagta hai 
// Simply  bole toh pehle CHARACTER kis sirf ASCII valuecheck hoti hai 
// aur ussi ke according comparison hota hai

console.log();
console.log("Rohan">"Rohandas");
console.log("m">"fgwfrfs");

console.log(10>"10");
console.log(10>="10");
console.log(10>=true)
// GYAN ==> Ek  koi bhi type hai , usko agar muje compare karna hai dusre kisi type se
//          toh dono number mein convert honge 

console.log();
console.log(null>"");
console.log(null>="");

// Finally LOOP ka gyan

// for(let i=0;i<n;i++) { console.log(i); }

// while (consition){ Statement; }

// Do While 
// do { Statement }while(consition);

// if else condition 
// if(condition) {} else
// if /else if / else 

// Logical Operator 
// && , || , !
console.log();

console.log(true&&true);
console.log(true&&false);
console.log(false&&true);
console.log(false&&false);

console.log();
console.log(true||true);
console.log(true||false);
console.log(false||true);
console.log(false||false);
console.log();

// &&
// && ==> If first value is false , it will return the first value itself
// if first value is true , it will return second value
let c1 = "Rohit";
let c2 = "Mohit";
let c3 ="";
let com = c1&&c2;
let c4 = c2&&c3;
// Agar pehli value true hua toh  toh second wali value output me denga 
// Agar pehli  hi false hai tohh usko hi output me denga
// aur aagr dusri wali bhi false hui pehli wali true toh tab bhi empty string hi milenga
console.log(com);
console.log(c4);

// ||
// || ==> If first value is true , it will return the first value itself
// if first value is false , it will return second value
let d1 = 20,d2 =0;
let d3 =10;
console.log(d1||d2);
console.log(d2||d3);

// !
console.log(4!=5);

//HOMEWORK
// BITWISE OPERATOR --> & , | 