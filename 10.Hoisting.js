//10 Hoisting
// js only hoist declaration not initialization.4
//js consists of 2 phase. i.e Memory create phase & execution phase.
//first do the declaration .second execute the code.

Greet();
function Greet()
{
    console.log("Hellow");
}

//because of hoisting function and var can be call any where.
//scope ko top ma huncha
// var x but no value ma undefined. var x nai gareko chaina bhanne not define
// console.log(x);//undefined // paila nai var x; garcha tesaile  undefined aayako nattra not define aau thiyo
// var x=20;
// console.log(x);

// hoist();
// function hoist()
// {
//     console.log("Hoist Function");// Hoist Function
// }

//memory creation phase[EC creation] & execution phase
//memory creation phase
//first ma sara hercha .declaration part memory ma rakhi halcha.execute garne ignore garcha

//phase 2 execution phase
//print 

// add(12,3);
// add(120,30);
// function add(a,b){
//     console.log(a+b);
// }



// console.log(y);
// let y=30;

//tempory dead zone


//Function Expression
console.log("var function");
var func1= function()
{
    console.log("var function");
}

//typescript
//git /github
