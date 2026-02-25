
// //back tick
// let str2=`abc
// abcd`
// console.log (str2);

// //7.function 

// •	Does specific task.Block of code
// •	Use for= define the function and reuse the code

//7.1 Syntax
function FunctionName(){block}

//7.2 Function Declaration 
function FunctionDeclaration(){
    console.log("Function Declaration")
}

//7.3 funtion invocation
FunctionDeclaration();

// //7.4 Function With Parameters & arguements

// function greet (name="Guest"){ //default value Guest// name is the parameter
//     console.log("Hellow ",name);
// }

// greet("Ram");//Ram is the arguement

// function AddGreet(name1,name2){
//     console.log(name1+name2)
// }

// AddGreet("Bishakha","Tuladhar");

// //7.5 Function with return type
// function add(a=0,b=0)
// {
//     let sum=a+b;
//     return (sum);
// }
// const sum2=add(12,34);
// console.log("sum2",sum2);
// console.log(add(12,3))

//7.6 Function Expression
//let var const
// const function_expression= function (a,b)
// {
//     return a+b;
// }
// console.log(function_expression(10,20));

//declaration
// function substract(a,b){
//     return (a-b);
// }
// console.log (substract(30,20));

// //expression
// const function_expression_sub=function (a,b)// important yesma funtionname chahindaina
// {
//     return (a-b);
// }
// console.log(function_expression_sub(50,30));

//7.7 Arrow Function // shortest form //no need to write function, functionname , even return
// const mul=(a,b)=>{
//     return a*b;
// }
// console.log(mul(12,3));

// const mul_short_form=(a,b)=>a*b;
// console.log(mul_short_form(10,20));

//7.8 Call Back function
//function as argument pass bhairako cha bhanne call back function
// const parent=function(callback) //higher order function because it take function as the input
// {
//     console.log("parent");
//     console.log(callback);
//     const result=callback(10);
//     console.log(result);
// }

// const child=function(a)//this is call back function// an  it doenot have function name
// {
//     console.log("Child Function",a);
//     return a*a;
// }

// parent(child);//parent(child()) will be wrong because call back doesnot take the value it will pass the reference.

//7.9 Higher order function
//input function ki function return . atleast yauta garne lai higher order function\
//when to use= afno ma control rakhnu cha bhanne use huncha.

//kun event ma kun call huncha testko lagi use huncha
const HigherOrderFunction=()=>{
    console.log("Higher Order Function");

    const child=()=>{
        console.log("Child");
    }
    return child// it higher order function because it return function
}
const children=HigherOrderFunction();
children();

//for eg. calculate discount
//student=>20%
//festival=>10%

const calculateDiscount=(price,logic)=>
{
    return logic(price);
} 

const studentDiscount=(price)=>
{
    return price*0.8;
}

const festivalDiscount=(price)=>
{
    return price*0.9;
}

const studentDis=calculateDiscount(1000,studentDiscount);
const festivalDis=festivalDiscount(1000,studentDiscount);
 

//7.10 Immediatly invoked function Expression
//use in= when to cleanup. once use never call
//7.10.1 Syntax
(
    function()
    {
        console.log("IIFE");
    }
)()

//7.11 Generator
//function execution pause play garna milcha
//7.11.1 Syntax

function* generate ()
{
    let i=0;
    while(true)
    {
        yield i;//return nai garne aani function ko...not sure
        i++;
    }
}
const gen=generate()
console.log(gen.next())//1
console.log(gen.next())//2
console.log(gen.next())//3
console.log(gen.next())//4
console.log(gen.next())//5
//console.log(generate().next().value)

//7.12 Anonymous function
//function which doesnot have name.

// let x=10
// add(10)

parent(function(a){
    console.log(a)
})