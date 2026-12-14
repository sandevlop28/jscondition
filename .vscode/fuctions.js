
// function ispossible(num) {
//     return num > 0;
// }
// console.log(ispossible(-4));

// function check(num){
//     return num>1000;

// }

// console.log(check(1001));

// default paramater

// function hello(name=`heyyy`){
//     console.log(name)  
// }
// hello();


// icursion factorial//

// function findFactorial(num) {
//     let result = 1; 

//     for (let i = 1; i <= num; i++) {
//         result = result * i;
//     }

//     return result; 
// }

// console.log(findFactorial(5));

// function factorial(num){
//     let result=1;
//     for(let i=1;i<=num;i++)
//         result=result*i;
//     return result;

// }

// console.log(factorial(5));
// 
// for(let i=1;i<5;i++){
//     console.log(i)
// }

// fuction expression

// let a = function(num){
//     return num %2==0;
// }

// console.log(a(12));

// arrow fuctions

// let a =(a,d,f)=>{return a+d+f}
// console.log(a(5,6,7)) 

// no paramter

// const sayhello=()=>"virat"
// console.log(sayhello());

// let doom=()=>"doomsday"
// console.log(doom());

// one paramter arrow
// let a = num=>num*2;
// console.log(a(2))

// two parameter arrow 

// let a = (a,b)=>a+b;
// console.log(a(2,5))

// mutiline arrow
// let a =(a)=>{
//     let sum =a+5;
//     if(a>35){
//         console.log("your are pass")
//     }
//     else{
//         console.log("fail")
//     }

// }

// console.log(a(40));

// variable aruguments---neraiya paamaters add panni 

// let a =function(...args){
//     let result=1;
//     for(let sum of args){
//         result+=sum
//     }
//     return result

// }

// console.log(a(1,5,6))

// let b =function(...arg){
//     let  result=0;
//     for(let s of arg){
//         result+=s
//     }
//     return result;
// }

// console.log(b(2,3,4))

// let prod2 = function() {
//     let result = 1;
//     for (let i = 0; i < arguments.length; i++) {
//         result *= arguments[i];
//     }
//     return result;
// };

// console.log(prod2(7, 6, 5, 4)); 

// call back function

// function greedadd(a,b){
//     console.log("total",a+b)
// }
// function greedminus(a,b){
//     console.log("total",a-b)
// }
// //HIIGERHER ORDER FUCTIONS
// function calculator(num1,num2,operation){

//     operation(num1,num2);

// }

// calculator(13, 45, greedminus);
// calculator(13, 45, greedadd);

// A=[1,2,3]
// A.forEach(a => console.log(a));

// Array.FOREACH(CALLFUNCTION)


// arr=[1,2,3,4,5]
// arr.forEach(display2)

// arr.forEach(display)

// function display(elements){
//     console.log(elements)
// }

// function display2(elements,index,array){
//     array[index]=elements*2
// }


// product=["apple","orange","carrot"]


// product.forEach(pro2)
// product.forEach(pro)

// function pro(elements){
//     console.log(elements)

// }


// function pro2(elements,index,array){
//         array[index] = elements.toUpperCase(); 
    
// }

// MAP 
 
// let inr=[12,34,55]
// // let usd=inr.map(x=>x*89)
// // console.log(usd)
// console.log(inr);
// inr.forEach(convert)


// function convert(elements,index,array){
//     array[index]=elements*89

// }

// object and array map and filter

// let product = [
//     { username: "santhosh", age: 25 }, // User 1 (Oru object)
//     { username: "saa", age: 23 }       // User 2 (Innoru object)
// ];

// const age =product.filter(x=>x.age<100)

// // const age=product.map(x=> x.usernname2)

// console.log(age)

// reduce


// let product=[12,132,4,555,666]

// const val=product.reduce((to,el)=>to+el)
// console.log(val)


// recurcive fuction and closser

// function startGame() {
//     let score = 10; // Game start aagum pothu score 0 (Secret variable)

//     // Game ungalukku oru 'addPoint' button-a veliya tharuthu (Returning Function)
//     return function() {
//         score = score + 10; // Pazhaya score-a nyabagam vachu +10 pannum (Closure!)
//         console.log("Current Score:", score);
//     };
// }

// // 1. Game-a start panni, button-a vaangikurom
// const shootButton = startGame();

// // 2. Button-a ovvoru thadavai amukkumpothu:
// shootButton(); // Output: Current Score: 10
// shootButton(); // Output: Current Score: 20
// shootButton(); // Output: Current Score: 30

// let a =[1,2,3,2,34,5,555,55]
// let set=new Set(a)
// console.log(a)
// console.log(set)

// let a =[12,2,2,3,3]

// let ab=new Map()
// ab.set(`product`,12)

// console.log(ab)




