//8.Array Methods

                         //foreach                                                            //map         //filter
//return                 N                                                                 Y(new array)     Y(new array)
//change orignal value     N                                                                N               n
//syntax    arr.forEach((value,index.array)=>{console.log(value,index,array) })   const MapResult=arr.map((value,index,array)=>return value*2)



//8.1 Higher Order Methods

const numbers=[20,30,40,50,60,71];
//8.1.1 Looping Array
//8.1.1.1 ForEach
//doesnot give return
console.log("ForEach Example");
numbers.forEach((value,index,array)=>{//numbers.forEach(function(value,index,array)
    console.log(value,index,array) //20 0 [20,30...]   30 1[20,30] ...
})
//8.1.2 Tranformations //map
//return new array
//doesnot change the original array
//returns same input array
console.log("Map Example");
const mapResult=numbers.map((value,index,array)=>{
    return value*2
})
console.log(numbers);
console.log(mapResult);

//8.1.3 Filter
//return new array
//doesnot change the original array
console.log("Filter Example");
const filterResult=numbers.filter((value,index,array)=>{
    if(value>40){
        return value;
    }
})
console.log(filterResult);

console.log("Filter Result 2");
const filterResult2=numbers.filter((value,index,array)=> value>40)
console.log(filterResult2);

 //8.1.4 Find Index
//it stops immediately when it find the index.
//return value
// original value doesnot change
console.log("Find Index");
const findIndex=numbers.findIndex((value)=>
{
    if(value >=40)
    {
        return value
    }
})
console.log(findIndex); //2
 
//8.1.5 every/some
//return only boolean
console.log("Every/Some")
const  IsEveryEven=numbers.every((value)=>value%2===0)
console.log (IsEveryEven); //false

const IsSomeEven=numbers.some((value)=>value%2===0)
console.log (IsSomeEven);//true


//8.1.6 Reduce 
//return single value  
//for eg we need to sum the array result
console.log("Reduce");
const reduceResult=numbers.reduce((acc,value)=>{
    return acc=acc+value
},10) //start value 10
console.log(reduceResult);  //281

//Q. find the student who passed in exam scoring more than 60 marks in average
 console.log ("Question")

const students = [
    {
        name: "Bishakha",
        roll: 10,
        std: 10,
        marks: [56, 45, 7, 100, 100] // Sum: 251    avg: 60.1
    },
    {
        name: "Shyam",
        roll: 12,
        std: 10,
        marks: [50, 30, 28, 57, 35] // Sum: 200  avg:40
    },
    {
        name: "John",
        roll: 13,
        std: 10,
        marks: [10, 15, 5, 10, 10]  // Sum: 50    avg:10 
    }
];  

const passedStudentName=students.map((student,index,array)=>{
    const totalMark=student.marks.reduce((acc,value)=>{return acc+=value},0)
    console.log("TotalMark",totalMark);

    const avgMark=totalMark/student.marks.length;
    console.log("Average Mark",avgMark);

    student["averageMark"]=avgMark;
    console.log(students);
    return student
}).filter((value,index,array)=>value>=60)

.map(students=>students.name)

//.map((students)=>students.name)
console.log(passedStudentName);



// const passedStudentName=students.map((value,index,array)=>{
//     const totalMarks=value.marks.reduce((acc,value)=>{
//         return acc+=value
//     })
//     console.log("totalMarks",totalMarks); 
//     const avg=totalMarks/value.marks.length; 
//     console.log(avg);
//     value["averageMark"]=avg; 
//     return value
// })
// console.log(passedStudentName);


// const new_arr=students.map((student)=>{
//     console.log(student);
//     const total_marks=student.marks.reduce((acc,mark)=>{
//             return acc+=mark
//     },0)
//     const avg=total_marks/student.marks.length;
//     student["avg_marks"]=avg
//     return student;
// }).filter((val)=> val.avg_marks>=60)
// console.log(new_arr);


// //filter passed students
// const passed_students=new_arr.filter((stu)=> stu.avg.mark >=60);
// console.log(passed_students);

// const passed_stu_name=passed_students.map(
// (stu)=>"${stu.name}-${stu.avg_mark}%",
// );

//const PASS_MARK = 60;

// // 2. The Logic Pipeline
// const successfulStudents = students
//     // Step A: Use REDUCE inside MAP to calculate the total for each student
//     .map(s => {
//         const total = s.marks.reduce((sum, current) => sum + current, 0);
//         return { ...s, total }; // Returns the student object with a new 'total' property
//     })
//     // Step B: Use FILTER to keep only those who met the pass mark
//     .filter(s => s.total >= PASS_MARK)
//     // Step C: Use MAP to just get the names (Optional, for clean output)
//     .map(s => `${s.name} passed with a total of ${s.total}`);

// // 3. Output the Results
// console.log("--- Results ---");
// if (successfulStudents.length > 0) {
//     successfulStudents.forEach(result => console.log(result));
// } else {
//     console.log("Nobody passed.");
// }





// //
// const s=[
//     {
//         name:"Bishakha",
//         roll:10,
//         std:10,
//         marks:[56,45,7,87,56]
//     },
//     {
//         name:"Shyam",
//         roll:12,
//         std:10,
//         marks:[50,30,28,57,35]
//     },
//     ,
//     {
//         name:"Jon",
//         roll:12,
//         std:10,
//         marks:[50,30,28,57,35]
//     }
// ]
// //kun kun student ko average 60 above cha

// //map
// // const result1=student.map((value)=>{
// //     return value
// // })
// // Change the map slightly:
// const result2=s.map(s => {
//     const total = s.marks.reduce((acc, curr) => acc + curr, 0);
//     const average = total / s.marks.length; // Calculate average
//     return { ...s, average };
// })
// .filter(s => s.average >= 60);

// console.log(result2);

// const TransformationResult=numbers.map((value)=>{
//     return value*2
// })
// console.log(numbers);
// console.log(TransformationResult);



//reduce
// const result=student.reduce((acc,value)=>{
//     acc+value
//     return acc=
// })
//filter
//map

//average 60 pass ho
// Map
// filter 
// reduce

//short
