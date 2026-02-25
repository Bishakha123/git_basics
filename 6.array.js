console.log("test");
//array
// //!array
// //non primitive datatype
// //key and value pair
// //array start with 0th index
// //when to use=when we need multiple data. just like to store list, number, boolean , even array pani .chuttai garda logic garna garo huncha
// // //object =only single data, developer need to define  the key. (in array it itself)

//6.1 create array
//6.1.1new keyword
// var array_number=new Array(100,101,102,103,104,105);
// //6.1.2 array literal
// var array_name=["Ram","Sita","Hari","Shyam"];

// // //! reading element 
// //6.2.2 Bracket
// console.log(array_name[0]) 

 
 
//  let numbers=[1,2,3,4,5,6]
 
// // //!adding new element
// // //* from end index
// // number.push(11,12,13,14,15)

// // //* from first index
// // number.unshift(-5,-4,-3,-2,-1,0)
// // console.log(numbers)

// // //! removing element
// // //*from end index
// // //pop
// // const pop_element=number.pop()

// // //* from start index
// // //shift
// // const first=numbers.shift()
// // console.log(first)


// //includes
// //return boolean
// console.log(numbers.includes(10))

// //indexof
// console.log(numbers.indexOf(3))// 3 cha bhanne output tehi dincha aru search gardaina
// console.log(numbers.indexOf(30))// output -1 if there is no value then it shows -1 value
// console.log(numbers.lastIndexOf(3))//3 paila vetyo bhanne tyo deeyo pachi feri last samma search garcha

// //!length
// console.log(numbers.length)
// console.log(numbers.length-1)
// console.log(numbers[-1])//undefined
// console.log(numbers.at(0))//numbers[0]
// console.log(numbers.at(-2))//last bata 2nd ko output dincha

// //!slice
// console.log(numbers.slice(0,4))//end index ignore garcha

// //!splice (startIndex, deleteCount, iteam1,item2.....itemn)
// console.log(numbers)
// const splice_number=numbers.splice(1,3)//delete from 1 index to 3 item and add another item
// const splice_number=numbers.splice(1,0,100,101,102,103)//delete from 1 index to 3 item and add another item
// console.log(splice_number)

// //!array methods


// //functions