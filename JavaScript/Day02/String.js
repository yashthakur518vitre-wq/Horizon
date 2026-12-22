// String

// const str1 = "Yash"; // Next Line me nhi le ja sakte ha 
// const str2 = 'Kartikeya Singh'; // Same Single Quotation me bhi hotah hai 
// const day = 18;
// const str3 = `Strike is coming on ${day}`; // Next Line me aa sakta haai isme

// console.log(str3);

// const str = `Hello Coder Army Coder`;

// console.log(str.length);
// console.log(str[0]);

// str[2]="hekk"; // String is immutable
// console.log(str[2]);

// Upper Case 
// console.log(str.toUpperCase());
// Lower Case
// console.log(str.toLowerCase());

// Finding Substring

// First Index 
// console.log(str.indexOf('Cod')); // if not present then it will give -1
// Last Index
// console.log(str.lastIndexOf("Ar"));
// includes
// console.log(str.includes('Cod'));

// Extracting Substring
// console.log(str);

// console.log(str.slice(2,7)); // str.slice(a,b) --> a to b-1 --> b wala index is not included
// console.log(str.slice(3));

// console.log(str.slice(-4));
// console.log(str.slice(-5,-2));

// console.log(str.substring(2,5)); // Substring don'thave negative indexing like slice



// String Concanetation

// const a = "Rohit";
// const b = "Negi";
// const c = a+" "+b;
// console.log(c);


// console.log(24+"Rohit");
// console.log(24+"Rohit"+10);
// console.log(24+30+"Rohit");

// console.log(str.replace("Cod","Renn"));
// console.log(str.replaceAll("Cod","Renn"));


// TRIMMING WHITESPACING
// const user = " Rohit";
// console.log(user.trim());

// SPLITTING STRINGS
// const names = "Rohit,Mohit,Suraj,Rohan,Anjali";
// console.log(names.split(","));
// console.log(names.split(" "));

// DATE 
// const now = new Date();
// console.log(now);
// console.log(now.toString());
// console.log(now.toISOString());
// console.log(now.toLocaleString());
//  yeh information mil kaha se rahi hai  --> yeh hamare system se time utha rha hai
// js ko hamare system ka access mil kaha se rha hai
// system clock --> ek cheez hoti hai jo time manage karti hai
// LOCAL time chal rha 
// console.log(now.getDay());
// console.log(now.getDate());
// console.log(now.getFullYear());
// console.log(now.getMonth()); // 0 based  indexing  hoti hai  yaha pe

// console.log(now.getHours());
// console.log(now.getSeconds());

// Days : Mond-Tue --> 0 based index
// Month : 0 based indexing
// year month date hour minute second millisecond
// const now = new Date(2025,8,23,6,34,2,56);
// console.log(now.toString());
// inconsistency in the DATE object
// due to these inconsistency we use library
// why these inconsistencies because js is currently used in so many website so due to which it is just so
// and we change it then many websites will began to collapse 

// TimeStamp
// const now = Date.now();
// const date = new Date(1797864414486);
// const date = new Date(0);
// console.log(now); // time in millisecond--> 1797864414486 : TimeStamp --> yeh har jagah same hota hai
// console.log(date.toString()); // 1797864414486

const now = Date.now();
const date = new Date(now);
console.log(date);
console.log(now);

// UTC format is easy for the comparison 
// why in millisecond --> well it is easy to compare 

// - (ms result) --> will give us time before 1970 --> peeche jayenge
// browser automatically converts utc time into local time
// -->  vscode --> tuc wala dikhayenga but 
// -->  browser --> aapko local time dikhayenga 


















