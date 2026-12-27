// Object
// key value
// const user ={
//     name : "Rohit",
//     age : 20,
//     emailID : "negi@gmail.com",
//     amount : 3400,
//     "home address" : "dwarka"// rarely
// }
// bts -> yeh jo aapki key hoti hai --> yeh isko as a string store karta hai

// console.log(user["name"]);
// console.log(user["home address"]);

// console.log(user);
// console.log(typeof user);

//CRUD operation :- Create read update delete
// console.log(user.age);

// update
// user.aadhar = 1234;
// user.amount = 5000;

// console.log(user);

// delete
// delete user.emailID;
// console.log(user);

// const user ={
//     name : "Rohit",
//     age : 20,
//     emailID : "negi@gmail.com",
//     amount : 3400,
// }

// const user2 =  user;
// user.age = 90;
// console.log(user);

// Important

// console.log(Object.keys(user));
// console.log(Object.values(user));
// console.log(Object.entries(user));

// for(let keys in user){
//     // console.log(keys);
//     console.log(keys,user[keys]);
    
// }

// const user ={
//     name : "Rohit",
//     age : 20,
//     emailID : "negi@gmail.com",
//     amount : 3400,
// }
// const name = user.name;
// const age = user.age;

// OBJECT DESTRUCTURING
// const {name,age,amount} = user;
// console.log(name,age);

// const arr = [10,20,30,49];
// const [first,second] = arr;
// console.log(first,second);

// aap agar usko dusra naam dena chahiye
// const {name:userName,age:userAge} = user;
// console.log(userName,userAge);

// aapdirect object ke upar for-of loopnhi laga sakte hai
// const user ={
//     name : "Rohit",
//     age : 20,
//     emailID : "negi@gmail.com",
//     amount : 3400,
// }
// for(let keys of Object.keys(user)){
    //     console.log(keys);
    
    // }
// for(let values of Object.values(user)){
//     console.log(values);
    
// }
// for(let values of Object.entries(user)){
    //     console.log(values);
    
    // }

// // DESTRUCTING BHI KAR SAKTE HAI UPAR WALE KO
// for(let [keys,values] of Object.entries(user)){
//     console.log(keys,values);
    
// }

// const user ={
//         name : "Rohit",
//         age : 20,
//         emailID : "negi@gmail.com",
//         amount : 3400,
//         greeting : function(){
//             console.log(`Strike is coming on 19 June ${this.name}`);
//             return 20;
//         }
// }
// // problem with &{user.name}
// const user2 ={
//     name:"Mohan",
//     account:201
// }
// user2.greeting = user.greeting;
// // console.log(user2);
// user2.greeting(); // yaha me wo rohit wali value aise hi chali gayi hongi
// using this.name will refer to user2 wala name

// const va = user.greeting();
// console.log(va);

// nested object
// const user ={
//         name : "Rohit",
//         age : 20,
//         emailID : "negi@gmail.com",
//         amount : 3400,
//         address : {
//             city:"hardoi",
//             state:"Uttarkhand"
//         }
// }
// console.log(user.address.city);

// Shallow Copy && Deep Copy
// Shallow COPY
// user2.name = "Mohan";
// console.log(user);
// console.log(user2);

// Deep Copy
// const user2 = structuredClone(user);
// user2.address.city = "Bareilly";
// console.log(user);
// console.log(user2);
//  one thing, you cannot make a structuredClone if you have method inside an object, you have to remove that

// key : string || symbol
const sym = Symbol("id");
const user = {
    name :  "Rohit",
    age :20,
    0: 100,
    2 : "Mohan",
    [sym]:"hello ji"
    // aap key aese bhi de sakte ho
    // BTS :- ARRAY BHI AISA HI KARKA HAI
}
console.log(user[sym]);
