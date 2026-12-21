// Number
// let a =10;
// let b =345.6821;

// console.log(typeof b.toFixed(1));
//.toFixed()--> ek string return karta hai
// aur kya isse b change hua --> toh nhi b ki value me no change 
// why --> beacuse data is number --> number is immutable

// console.log(b.toPrecision(4));
// .toPrecision -->ki kitni precise value leni hai from left to right
// yeh bhi string return karta hai

// let a = new Number(20);
// let b = new Number(20);
//console.log(a===b); // for object to be same they must point out to the same reference
// the comparison of object are done on the basis of Reference
// console.log(Boolean(new Number(0)));
// console.log(Boolean(new Number([])));
// yaha pe wo yeh nhi dekhenga ki value hai ki nhi balti wo yeh dekhenga ki 
// ki reference exist kar rha hai -->agar ha toh wo usko true mark kar denga

// console.log(typeof a); // Object
// console.log(typeof b);

// Non-Primitive Data : Reference ke according compare honge 
// Primitive : Copy By Reference --> Comparison on the basis of Data

// Introduction To Math Object

// console.log(Math.abs(-4));
// console.log(Math.PI);
// console.log(Math.LN10);
// console.log(Math.SQRT2);
// console.log(Math.ceil(2.3));
// console.log(Math.floor(2.3));
// console.log(Math.floor(2.3));
// console.log(Math.log10(20));
// console.log(Math.max(44,5,3,778,33));

// Math.random
// console.log(Math.random());
// Range --> [0,1) : It will generate value between 0 and 1 , where 0 is included but 1 is not inlcuded

// console.log(Math.floor(Math.random()*10)+1);
// Dice 
// console.log(Math.floor(Math.random()*6)+1);

// Math.floor(Math.random()*totalNumberOfOutcomes)+shift 
// Math.floor(Math.random()*(max-min+1))+min

// 15--25
// console.log(Math.floor(Math.random()*11)+15);

// OTP Generate : 4 Digits: 1000-9990
// console.log(Math.floor(Math.random()*(9999-1000+1))+1000);

// Math.random --> seed me time ko utha leta hai
// cryptolibrary --> seed ko random karta hai
// Cryptolibrary --> seed ko random event se utha ka hai--> mouse, rom , temp

