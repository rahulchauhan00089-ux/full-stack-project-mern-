 
 // destructuring : code start
//  let student ={
//     name : "varad",
//     rollno:45,
//     subjects: ["math","english","hindi"],
//     // totalMarks:56

// }
// let{subjects,name,roolno} = student
// console.log(subjects);

// let{subjects,...variable} = student
// console.log(variable);


// how to rename key
// let vishal = subjects // mathod 1 hai ye acess karne ka
// console.log(vishal);


// let{subjects:vishal,totalMarks=87,...variable} = student //  method 2 hai acess (rename )karne ka
// console.log(vishal);
// console.log(totalMarks);




// code start from here

// merging the 2 object 

// let obj1 = {
//     name:"rahulchauhan",
//     phone:6391246027

// }

// let obj2 ={
//     address: "india",
//     aadharCard:79827366797,
//     name:"yash"

// }

// let obj3 = {...obj1,...obj2}  // key ke anadar duplictae element not allowed hai
// console.log(obj3); // jo sabse last mai aege uski manyata sabse jyada hogi



// code start 
//  array and update

// let  arr = [1,2,3,4]
// arr = ["rahul","chauhan"]
// console.log(arr);

// method 2 in array
// const  arr = [1,2,3,4] // const mai 1,1 value ko uadate kar sakte hao ek saath  nhi kar sakte ho
// arr[2]= "updated"
// console.log(arr);




// code start here 
//  updation in object

// method1
// let obj ={
//     name:"rahul chauhan",
//     rollno:56
// }

//  obj ={
//     add:"I LOVE YOU BABAU VERY MUCH "
// }
// console.log(obj);


// const obj ={
//     name:"rahul chauhan",
//     rollno:56,
//     address: null
// }

 
// obj["name"] = "vanshika" // rahul chauhan name change ho gya vanshika se 
// delete obj.rollno // property deleted
// console.log(obj);
// console.log(obj.address?.street); // ?optional chaining 




// dusra concept 

// let arr1 = [1,2,3,4,5,6]

// arr1.push(7)
// arr1.splice(1,3)
// arr1.splice(2,0,["add"]) // add
// arr1.splice(3,2,["replace"]) // replace , 2 ka mtlb hai ki mai 2 unit delete kar raha hu

// console.log(arr1); //0 ka mtlb hai ki mai kuch nhi delete kar raha hu 

//  let trimArr = arr1.slice(0,2)
// console.log(trimArr);

// console.log(arr1.indexOf(653575)); // if value not present written -1
// console.log(arr1.indexOf(3)); //  if present written its index




// naya cocept start hua hai

// let arr1 = [1,2,3,4,5,6]
//  let res = arr1.find((value)=>{
// return value ===3;

//  })
//  console.log(res);



// index dega 

// let resIndex = arr1.findIndex((value)=>{
//     return value == 6;

// })
// console.log(resIndex);


// naya concept start hua hai
// flat -> koi nested array nahi bacha hai 
// let arr3 = [1,2,3,4,5,6,[6,7,8,[78,98]]]
// arr3.flat()
// console.log(arr3);
// console.log(arr3.flat());
// console.log(arr3.flat(Infinity));  // infinity ka matlab hai




// naya code start hua hai yaha se
// mutability

// let arr4= [4,5,6,7,8]
// let arrCopy = arr4;
// let arrCopy2 = [...arr4];// spread operator
// arrCopy2.pop()
// console.log("arr4",arr4);
// console.log("arrCopy",arrCopy);


// 

















 

































