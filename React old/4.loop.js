// //Loop
// //!do while
// let i=0;
// do
// {
//     console.log(i);
//     i++;
// }
// while(i<=10)

// //!while
// let j=0;
// while(j<=10)
// {
//     console.log(j);
//     j++;
// }

// //!for
// for (k=0; k<=10 ;k++)
// {
//     console.log(k);
// }

 
//! constrol transfer 
//break=Completely execute from the loop
//continue=
//break (loop bata completely execute), continue(current lai rokcha arko condition check garne)
 
// for(let i=0; i<=10; i++)
// {
//     if(i==5) 
//     {
//         break;
//     }     
//     console.log(i)
// }

// for(let i=0; i<=10; i++)
// {
//     if(i==5) 
//     {
//         continue;
//     }     
//     console.log(i)
// }
//print even number

// for (i=0; i<=10; i++)
// {
//     if(i % 2===0)  //if (i%2) falsly value
//     {
//         continue;
//     }
//     console.log(i);
// }

//*for in
//obj =for of garna mildaina. for in garna milcha
//key
//only in boject
//*for of
//value dincha
//only in array

let numbers=[1,2,3,4,5,6,7,8,9,10]
let user={
    name:'Bishakha',
    age=20
    email='aa@gmail.com'
}

//for in
//only in object
for(let key in numbers)
{
    console.log(numbers)
}

//for of
//cannot do forof in object
for(let value of numbers)
{
    console.log(value)
}