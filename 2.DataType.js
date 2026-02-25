//DataType
//Primitive DataType                            Reference/Non-Primitive DataType
//

//Primitive DataTypes
let name="Bishakha"; //string
let age=1234 //number
let IsMale=true; //boolean
let aa=undefined; // let aa; //undefined
let bb=null; //null
let cc=Symbol("abc");//symbol// for unique key
let dd=Symbol("abc")

if(cc===dd)
{
    console.log("True")
}
else{
    console.log("false")
}

//Reference/ Non-Primitive DataTypes
//array
let school=["Gems","Galaxy"];
console.log(school);

//object
let kyc={
    name:"Bishakha",
    age:16,
    IsMale:false
}
console.log(kyc);

//function
function Greet ()
{
    console.log("Greet");
}
Greet();