// forEach , filter , reducer , map , set

// const arr = [10,20,30,21,90];
// let sum = 0 ;
// arr.forEach((number,index,arr)=>{
    //     // console.log(number,index,arr);
    //     sum+=number;
// });
// console.log(sum);

// filter
// const arr = [10,20,30,21,90];
// const arr2 = arr.filter((number)=>number>25);

// console.log(arr2);
// this =[10,20,30,21,90];

// const compare = (number)=>number>25;


// For Creating Generalise Method -->matlab har  ek array pe use kar paye toh

// Array.prototype.filtering = function(compare){
//     const ans =[];
//     for(let num of this){
//        if(compare(num)){
//         ans.push(num);
//        }     
//     }
//     return ans;
// }

// arr.filtering = function(compare){
//     const ans =[];
//     for(let num of this){
//        if(compare(num)){
//         ans.push(num);
//        }     
//     }
//     return ans;
// }


// const newArr = arr.filtering((num)=>num>25);
// console.log(newArr);

// yaha pe filtering wala method sirf arr wali array ke pass hi sirf 


// const a = [80,30,15,31,42,78];
// const answer = a.filtering((num)=>num>25);
// console.log(answer);


// // map --> yeh uss itme ko selct karenga hi karenga ab yeh aap pe depend karta hai ki aapko kya chaiye
// kya aapko uske sizeko double karna , muje kya usko change  karna  hai 
// const arr = [10,20,30,21,90];
// const newArr = arr.map((num)=> num*2);
// console.log(newArr);

// Real  World Use Case
// for-each ki tarh isme bhi aap product,index,arr de sakta
// const products = [
//   // Electronics
//   { id: 1, name: "Laptop", category: "Electronics", price: 1200, inStock: true },
//   { id: 2, name: "Headphones", category: "Electronics", price: 200, inStock: true },
//   { id: 3, name: "Smartphone", category: "Electronics", price: 800, inStock: false },
//   { id: 4, name: "Monitor", category: "Electronics", price: 300, inStock: true },
//   { id: 5, name: "Keyboard", category: "Electronics", price: 75, inStock: true },

//   // Books
//   { id: 6, name: "The Hobbit", category: "Books", price: 25, inStock: true },
//   { id: 7, name: "A Brief History of Time", category: "Books", price: 30, inStock: true },
//   { id: 8, name: "Dune", category: "Books", price: 28, inStock: false },

//   // Appliances
//   { id: 9, name: "Coffee Maker", category: "Appliances", price: 150, inStock: false },
//   { id: 10, name: "Blender", category: "Appliances", price: 80, inStock: true },
//   { id: 11, name: "Toaster", category: "Appliances", price: 45, inStock: true },
//   { id: 12, name: "Microwave Oven", category: "Appliances", price: 220, inStock: true },

//   // Clothing
//   { id: 13, name: "T-Shirt", category: "Clothing", price: 20, inStock: true },
//   { id: 14, name: "Jeans", category: "Clothing", price: 60, inStock: false },
//   { id: 15, name: "Jacket", category: "Clothing", price: 110, inStock: true },

//   // Home Goods
//   { id: 16, name: "Desk Lamp", category: "Home Goods", price: 35, inStock: true },
//   { id: 17, name: "Scented Candle", category: "Home Goods", price: 15, inStock: true },
//   { id: 18, name: "Picture Frame", category: "Home Goods", price: 22, inStock: false },

//   // Groceries
//   { id: 19, name: "Organic Apples", category: "Groceries", price: 5, inStock: true },
//   { id: 20, name: "Artisan Bread", category: "Groceries", price: 8, inStock: true }
// ];

// const nProduct = products.filter((product)=>product.price>50 ).sort((a,b)=>b.price-a.price).map((product)=>({name:product.name , price:product.price}));
// console.table(nProduct);


// reduce
// accumulator = sum
// const sum = products.reduce((accumulator,currentvalue)=>{
//    if(currentvalue.inStock)
//     return accumulator + currentvalue.price;
// else
//     return accumulator;
// },0)
// console.log(sum);

// Data Strcuture : Set
// const arr = [10,20,30,10,25,15,10,20];
// console.log(arr);

// const s1 = new Set(arr);
// s1.add(11);
// console.log(s1);
// console.log(s1.has(20));
// s1.delete(10);
// console.log(s1);
// console.log(s1.size);
// s1.clear();
// console.log(s1);

// const email = ['ro@gm',"ra@gma","mo@gm","ro@gm"];
// const s2= new Set(email);
// console.log(s2);
// const UniqueEmail = [...new Set(email)];
// console.log(UniqueEmail);

// for(let num of s2){
//     console.log(num);
    
// }

// we have seen so far in object that our keys can only be string or Symbol 
// but now we want that our keys can be anything
// Data Structure :map

const m1 = new Map([
    ["Rohit",40],
    [2,"Rohit"],
    [true,11],
    [[10,23,44],"Mohit"]

])

console.log(m1);

m1.set({name:"kartik",age :20},false);
console.log(m1);
console.log(m1.has("Rohit"));
console.log(m1.get("Rohit"));
console.log(m1.size);
console.log();

for(let [keys,value] of m1){
    console.log(keys,value);
    
}
