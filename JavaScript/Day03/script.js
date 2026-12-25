// Array

// let marks = [100,50,70,80,90];

// console.log(marks);
// console.log(marks.length);

// let arr = [100,30,"Rohit",true];
// console.log(arr);
// console.log(arr[2]);

// console.log(typeof arr);

// Array Is Mutable
// arr[1] = 90;
// console.log(arr);

// push : Insert element at end
// arr.push(13);
// arr.push("vikas");
// console.log(arr);

// pop operation : Delete Element from end 
// arr.pop();
// console.log(arr);

// starting add kar sakte hai , delete the element at first place

// arr.unshift(10);
// arr.unshift(27);
// console.log(arr);

// arr.shift();
// console.log(arr);

// avoid doing unshift() and shift() operator

// let arr = [10,30,50,70,90];

// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }

// Array is Copy by reference
// for(let num of arr){
//     console.log(num);

// }

// let arr2=arr;
// arr2.push(12);
// console.log(arr);

// const arr = [10,30,50,70,90];
// arr[2] = 27;  // well yaha pe address wala pointer constant hogaya  hai
// arr = [80,90,11];
// console.log(arr); // TypeError: Assignment to constant variable.

// const arr = [10,30,50,70,90];
// const arr2 = arr.slice(2,4); //nayi array banti hai 
// console.log(arr);
// console.log(arr2);

// const arr3 = arr.splice(1,3,"rohit",19);
// console.log(arr);
// console.log(arr3);
// const arr = [10,30,50,90,11];
// const arr2 = ["yash",11,true];
// const arr4 = [90,4,false];

// // arr.push(arr2);
// // const arr3 = arr.concat(arr2,arr4);

// // spread operator
// const arr3 = [...arr,...arr2,...arr4];
// console.log(arr3);

// const names =["alice", "Bob","Charlie","rohit","mohit"];
// console.log(names.toString()); // yeh aapko ek naya string return karte denga
// console.log(names.join(" "));

// console.log(names.includes("Bob"));

// names.sort(); // sorting is done on the basis of ASCII values
// names.reverse();

// for descending order
// names.sort().reverse();
// console.log(names);

// const a = [101, 90, 80, 32, 91];
// a.sort();
// console.log(a);
// Reason --> because here the sorting is done on the basis of ASCII value
// here numbers are treated as character instead of being treated as number

// reason to make this rule of sorting --> well in js , array is a cluster 
// of various datatypes under same variable so due to which ,sorting will 
// not be applicable to be suited for all data types , which resulted in 
// common sorting criteria on the basis of ASCII value


// const arr = [10,"Rohit","Mohit",true];
// arr.sort();
// console.log(arr);

// const arr = [10,40,31,71,5,11];
// Custom Sorting : Ascending Order
// arr.sort((a,b) => a-b); 

// a = 10 
// b = 40
// ==> here (a-b)= -30 , so  it will imply that 10 will come before 40
// if (a-b) = -ve --> then a will come before b 
// if (a-b) = +ve --> then b will come before a 

// Custom Sorting : Descending Order
// arr.sort((a,b) => b-a); 
// simple logic --> agar +ve to change , if-ve no change
// console.log(arr);

// Flattening The Array

// const arr = [10,20,30,[40,90,[60,90,27],11],80];

// // const a = arr.flat(); // this only do flattening at one level
// // const a = arr.flat(2);// flattening at 2 level
// const a = arr.flat(Infinity);// agar kitni flattening karni hai pata hi nhi hai

// console.log(a);

// Array Behaving As Object
const a = [10,309,"Rohit",9.3,true];
a.name = "mrg";
// console.log(a["0"]);
console.log(a);









