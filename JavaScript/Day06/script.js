// Execution Context
// Memory Allocation
// a = undefined
// b = undefined
// addNumber = fnCode
// sumResult1 = undefined
// sumResult2 = undefined 

// Execution Phase

// a = 10
// b = 20
// addNumber = fnCode
// sumResult1 = 30
// sumResult2 = 9

// console.log(a);

// var a = 10;
// var b = 20;

// var sumResult1 = addNumber(a,b);
// console.log(sumResult1);

// function addNumber(num1,num2) {
//     var sum = num1+num2;
//     return sum;
// }
// var sumResult2 = addNumber(4,5);

// console.log(sumResult1,sumResult2);


// let const 
// Memory allocation
// a = <uninitialised> (temporal dead zone)
// b = <uninitialised> (temporal dead zone)
// temporal dead zone ka matlab hai ki isssko memory allocate
// lekin isko abhi tak koi bhi access nhi kar sakta hai
// jabtak iske andar koi actual me value nhi chali jaye

// Execution Phase
// a = 10
// b = 20 


let a = 10;
const b = 20;
// console.log(a);

// Function Expression

//  let const 
// Memory allocation
// a = <uninitialised> (temporal dead zone)
// b = <uninitialised> (temporal dead zone)
// addNumber = <uninitialised> (temporal dead zone)
// result = <uninitialised> (temporal dead zone)

// Execution Phase 
//  a =10
// b = 20
// addNumber = fnCode
// result = 30

const addNumber = function(num1,num2){
    const sum = num1+num2;
    return sum;
}
const result = addNumber(a,b);
console.log(result);



