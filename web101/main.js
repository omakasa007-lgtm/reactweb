//string, Number, Boolean, Array, Ob

//string
let fname ="John";
const idcard ="12";
//num
let age =30;
let height = 1.75;
console.log(fname);

//Boolean 
let isStudent = true;
fname ="Jane";
idcard = "34";
console.log('Frist Name:',fname,'Age:',age);

//+-*/

//**
// ==
// !=
// >
// <
// >=
// <=
//  */


//if - else condition
if (num1<=num2){
console.log("num1 ไม่เท่ากับ num2");
}
else{
    console.log("num1 ไม่เท่ากับ num2");
}
// &&
//||
// !


let num1 = 5
let num2 = 10

let result1 =!(num1>0)&&(num2==11)
let result1 =(num1>0)&&(num2==11)
let result2 =(num1==5||)(num2 == 11)
console.log(result1)
console.log(result2)
//**
// loop
// for
// whlile
// do while
//  */
let counter = 0;
while(counter<5){
    console.log(counter);
    counter++;
}

for (let i=0;i<5;i++){
    console.log(i);

}
//**
// Array */
let num = 1;
let num2 = 2;
let num3 = 3;

let arr =[1,2,3,4,5];
console.log(arr[4]); // 5
console.log(arr.lenght);//5

console.log(arr[arr.lenght - 1]);//5

//แทนที่
arr = [10,20,30,40,50];
console.log('age list',arr);

//ต่อ array
arr.push(60);
console.log('age list',arr);

//ลบตัวสุดท้าย
arr.pop();
console.log('age list',arr);

arr.sort()
console.log('age list',arr);

let namelist = ['John'];

//object
let age = 30
let name ="John"
let grade ='A'

let person = [{
    name: "John",
    age: 30,
    grade: 'A',

}
,{
    name:"jane",
    age
}]
console.log(person)

//**
// function */

function calculatio_grade (score){
    if (score >= 80){
        return 'A';
    }
    else if (score >= 70){
        return 'A';
    }else if (score >= 60){
        return 'A';
    }else if (score >= 50){
        return 'A';
    }    else {
            grade ='F';
        }
    return grade;
}
let grade1 = calculatio_grade(85);
let grade2 = calculatio_grade(75);
console.log(grade1);
console.log(grade2);

//**
// array */
let  score = [1,2,3,4,5];

for(let index = 0;index < score.leght;index++){
    console.log(score[index]);
} 

score.forEach((s)=>{
    console.log('forEach score',s);
})

//map
let newScore = score.map((s)=>{
    return s * 2;
})
console,log('newScore:',newScore);

//fillter
let newscore2 = score.filter((s)=>{
    return s > 50;
})
console.log(new)

//**
// cbjects funtions */

const person = [{
    name:"john",
    age:30;
    city:"New York"
},{
    name:"jane",
    age:25,
    city:"Los Angeles"
}]  