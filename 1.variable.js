//1)Variable

//var        //let                                          //const
//can be updated                     Y             Y                                              N
//Can be redeclare                   Y              N(in same scope)Y(in different scope)          N
//value can be string                Y              N                                              N
//scope                           //function scope  block scope                                   block scope
//hoist                         //hoist huncha...... //hoist huncha but tempory

//on basis of scope
if (true) {
  var leakyVar = "I escaped the block!";
  let lockedLet = "I am trapped in here!";
  const lockedConst = "Me too!";
}

console.log(leakyVar); // Output: "I escaped the block!"
console.log(lockedLet); // ❌ ReferenceError: lockedLet is not defined
console.log(lockedConst); // ❌ ReferenceError: lockedConst is not defined

function myHouse() {
  var secretVar = "I am a function secret";
  let secretLet = "I am also a secret";

  console.log(secretVar); // Works!
}
myHouse();
console.log(secretVar); // ❌ ReferenceError: secretVar is not defined

//1.1 var
console.log("var");
var a = 10;
console.log(a); //10
{
  var a = 20;
  console.log(a); //20
}
console.log(a); //20

//1.2a let
console.log("let");
let b = 10;
console.log(b); //10
{
  let b = 20;
  console.log(b); //20
}
console.log(b); //10

//1.2b let2
console.log("let2");
let c = 10;
console.log(c); //10
c = 20;
console.log(c); //20

//1.3 const
console.log("const");
const d = 10;
console.log(d);
