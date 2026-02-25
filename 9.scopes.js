//9 Scopes
// imp var is global for global and block only not for function
//scope use=defines where the variables are visible/accessible

//9.1 Types
//9.1.1 Gobal Scope
//kunnai vairable global cha bhanne. kunai pani point access pani modify garna milcha
//dherai jasto use gardaina. ekdamai chaheeyo bhanne mattra use garcha.

//let const var
// const globalConst="Global Const";
// let globalLet="Global Let";
// var globalVar="Global Var";

// console.log("global",globalConst);
// console.log("global",globalLet);
// console.log("global",globalVar);
// if(true)
// {
//     globalLet="123";
//     console.log("block",globalConst);
//     console.log('block',globalLet);
//     console.log("block",globalVar);
// }
// function scope(){
//     console.log("function",globalConst);
//     console.log('function',globalLet);
//     console.log("function",globalVar);
// }
// scope();

//9.1.2 Block Scope
//{}
// if(true)
// {
//     const blockConst="Block Const";
//     let blockLet="Block Let";
//     var blockVar="Block Var";

//     globalLet="123";
//     console.log("block",blockConst);
//     console.log('block',globalLet);
//     console.log("block",globalVar);
// }
// console.log(blockVar);//can block var access any where but not const and var can be define
// function scope(){
//     console.log(blockVar);//block var even can be access inside the function
//     // console.log("function",functionConst);
//     // console.log('function',globalLet);
//     // console.log("function",globalVar);
// }
// scope();

//9.1.3 Function Scope
// function scope()
// {
//      const functionConst="Function Const";
//     let functionLet="Function Let";
//     var functionVar="Function Var";

//      console.log("function",functionConst);
//     console.log('function',functionLet);
//     console.log("function",functionVar);
// }
// scope();
// console.log(functionVar);//function var only access inside the function

//9.1.4 Lexial Scope
//herirachy jastai
//bhittra(two)le outer(one)parent kunai variable lai access garna milcha
// function one(){
//     let x=10;
//     function two(){
//         console.log(x);
//     }
//     two();
// }
// one(); //10

//9.1.5 Scope Chaining
//first afno ma hercha
//every step up jacha . afno ma hercha. tyo payana bhanne parent ko hercha. global ma hercha.
//undefined bhancha if global ma pani bhetena bhanne
// let x=100;
// function one(){
//     let x=10;
//     function two(){
//         let x=20;
//         console.log(x);
//     }
//     two();
// }
// one(); //20


// function one()
// {
//     if(true)
//     {
//         let x=200;
//         console.log(x);
//         x=100;
//     }
//     console.log(x);//not defined//because it always go down to up// for this solution we need to use var
// }
// one();


// function one()
// {
//     let x=200;
//     if(true)
//     {
//         console.log(x);
//         x=100;
//     }
//     console.log(x); 
// }
// one();



function one()
{
    let x=200;
    if(true)
    {
        if(true)
        {
            console.log(x);//200
            x=400;
        }
        console.log(x);
    }
    console.log(x);  
}
one();
