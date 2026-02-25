//! object
//non primetive datatype
//data structure
//data store in key ,value pair


//new keyword
const obj=new Object()

//{} object literal
const user={
    name:'Ram',
    email:'aa@gmail.com',
    age:10,
    IsMale:true,
    address:{
        city:'Ason',
        ward:27
    }
}

// console.log(obj,user)

// //!accessing object properties
//a) Dot Notation
// console.log(user.email);
// let user_email=user.email
// console.log(user_email);

// //* bracket notation([])
// console.log(user['name']);//if in key there is space //dynamic cha bhanne
const user2={
    name:'Bishakha',
    "Is Male": true
}
console.log(user2['Is Male'])


let key='name'
console.log(user[key]);


// //!modify object property
user.age=27
 console.log(user.age)

//  //! addin new property
 user.password='Nepal'
 console.log(user.password)
 console.log(user['password'])

 


//  {}//true
//  if({})
//  {
//     console.log('run')
//  }

//  //console.log({}==={})

//  console.log(user.address.ward)
//  console.log(user['address']['city'])

//  //delete object
 delete user.age
 console.log(user)

 //!optional chaining
 console.log(user.address?.ward)

 //array