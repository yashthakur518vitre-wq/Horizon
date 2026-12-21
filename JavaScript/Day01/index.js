// variable  ko kaise banate hai

let name = "Rohit";
let age = 20;

age = 30;
// let age  = 23;
// SyntaxError: Identifier 'age' has already been declared
console.log(name, age);

const account = 1234;
// account =45
// error --> type  error: Assignment to  constant variable 
console.log(account);
// const ke chocle ki jab tum muje declare karonge na tabhimeri initialisation bhi karna 
var a = 10;
var a = 20;
console.log(a);


// Scope waali batcheet of var
// var sirf global scope or function ko izzat detha hai
if (true) {
    var a = 20;
}
console.log(a);

// function scope ki full izzat
function fun() {
    var c = 23;
}
// console.log(c);
// ReferenceError: c is not defined

// Scope waali batcheet of let , const
if (true) {
    let c = 90;
    //cki life sirf itne se hi scope me  hai iske  bahar nhi hai
}
//ReferenceError: c is not defined
// console.log(c);

function check() {
    let z = 314;
}
//ReferenceError: z is not defined
// console.log(z);

//datatype

// primitive data type 
//number,string , boolean  ,undefined , null, bigint,symbol

// number
//number kitni byte ki memort leta hai ?? -->yeh 8 byte ki memory leta hai aur ussi  me usko int aur floating point number  dono ko hi darsana hai 
let p1 = 2;
let p2 = 23.43;
console.log(p1, typeof p1);
console.log(p2, typeof p2);

// string
let s1 = "arun";
let s2 = "";
console.log(s1, typeof s1);
console.log(s2, typeof s2);

//boolean 
let b1 = true;
let b2 = false;
console.log(b1, typeof b1);
console.log(b2, typeof b2, "\n");

// undefined
let user;
console.log(user);

//bigint -->  bahut baara number
let n3 = 12345678909875435888888666n;
console.log(n3, typeof n3);

// null
// iska simple meaning yeh hai ki me iss variable  ke undar kuch nhi  dalna chahta hu (intentionally)
let weather = null;
console.log(weather, typeof null);
// bohot famous js ka bug hai                            
// null  v/s undefined
// let Weather = current_weather("Dwarka");
//25
// null -->exist karta hai but currently not be able to find 
// undefined -->yeh city ko exist hi nhi karti databse me

//symbol -->yeh  unique chiizo ko create karne ke liye use hotah hai
const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(id1, typeof id1);
console.log(id2, typeof id2);
console.log(id1 === id2);


//non  primitve data type
// array,object.function
// sab non-primitive datatype ka typeof-->  Object hi niklenga
// array
console.log("\nArray")
let arr = [10, 20, 11, "rohit", true];
console.log(arr + "\n" + typeof arr + "\n");

// object 
console.log("\nObject")
let obj = {
    name: "rohit",
    age: 21,
    category: 'gen'
}
console.log(obj);
console.log(typeof obj);

//  function 
console.log("\nFunctions")
let s = function add() {
    console.log("hello");

}
console.log(s + "\n" + typeof s);
// par yaha par toh typeof function --> function dikah rhahai well indept wo bhi object hi hai
s();


// Immutability of Primitive Data Type
// are wohi java me string wali concept
let ab = 10;
ab = 20;
console.log(ab);

let str = "Rohit";
str[0]="m";
console.log(str);

// Non-primitive datatype are mutable

let Arr = [10,20,30,40];
Arr.push(90);
console.log(Arr);

let detail = {
    name : "Mohan",
    age : 20
}
// detail.name = "Sohan"
console.log(detail);

// primitive datatypes are --> pass by value

// non-primtive datatype are --> pass by reference
let obj2 = detail;
obj2.city = "hardoi";
console.log(obj2);

// why pass by reference
// memory representation kam hojati 
// in real world criteria there will be thousand of data in objm