// let originalprices = [122, 373,897]
// let discountprices = []

// for(value of originalprices ){
//     discountprices.push(value*0.9) // 10%discount
// }
// console.log(originalprices);
// console.log(discountprices);



// let originalprices = [122, 373,897]
// let discountprices = []

// const discountprices2 = originalprices.map((value)=>{
//     return value *0.9
// })
// console.log(discountprices2);



// new code start here
// ye array of object  hai

// let students = [
//     {
//         name: "rahul chauhan ",
//         marks: 100,
//     },


//     {
//         name: " ankit",
//         marks: 101,
//     },

//      {
//         name: " abhay",
//         marks: 199,
//     },

//      {
//         name: " raees",
//         marks: 121,
//     },
// ]

// const studentNames = students.map((student)=> student.name) // arrow function hai ye
// const studentMarks = students.map((student)=> student.marks) // arrow function hai ye

// console.log(studentNames,studentMarks);

// let boostedMarks  = students.map((student)=>{
//     return {...student, marks : student.marks+10}
// })

// console.log(boostedMarks);



// naya concept
// filter 


// let students = [
//     {
//         name: "rahul chauhan ",
//         marks: 56,
//     },


//     {
//         name: " ankit",
//         marks: 46,
//     },

//      {
//         name: " abhay",
//         marks: 33,
//     },

//      {
//         name: " raees",
//         marks: 30,
//     },
//      {
//         name: " allaudin",
//         marks: 28,
//     },
// ]


// console.log(studentNames,studentMarks);
// let failedStudents = []
// students.forEach((student)=>{
//     if(student.marks < 33 ){
//         failedStudents.push(student)
//     }
// })

// console.log(failedStudents);


// filter ka code yaha lga hai
// const failedStudents = students.filter((student)=> student.marks<33)
// console.log(failedStudents);

 



// naya code start ho rha hai
// reduce 

// let marks = [56,24,62,73,78]
// let totalMarks = 0
// marks.forEach((mark)=> totalMarks += mark)
// console.log(totalMarks)
  

 // reduce 
// let marks = [56,24,62,73,78];
// const totalMarks = marks.reduce((accumulator,currentValue)=>{
//     accumulator = accumulator+currentValue;
//     return accumulator;
// },0)
// console.log(totalMarks);



// const attendence = ["present","present","absent","present","absent"]

// let obj = {}
// attendence.forEach((value)=>{
//     if(obj[value]){
//         obj[value] = obj[value]+1
        
//     }
//     else{
//         obj[value] = 1
//     }
// })
// console.log(obj);


// naya code
// by reduce 

const attendence = ["present","present","absent","present","absent"]
const obj = attendence.reduce((acc,value)=>{

    acc[value] = (acc[value]|| 0)+1;
    return acc
},{})
console.log(obj);

































