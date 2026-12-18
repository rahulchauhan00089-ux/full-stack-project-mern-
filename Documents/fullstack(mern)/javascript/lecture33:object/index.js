// object 
// let product1 = [6737,7.7,19,"iphone"]
// console.log(product[0]);
// console.log(typeof product1);



// let product2 = {
//     price:7667,
//     avgRating: 89,
//     totalRevies:45,
//     discount:57,
//     666:"iphone",
//     "#":"rahulchauhan"


    // productName: "mackbook",
    // printProductName : function(){  // agar object mai method hai current ko refer karneke liye thiska use karte hai
    //     console.log(this.productName);
        
    // },


    // printProductName : function(){  // method hai ye
    //     console.log("Iphone 18 pro max");
        
    // },
    // printDiscount(){ // method hai syntax change hai bas
    //     console.log("10%");
        
    // }

    
// }
// product2.printProductName()
// product2.printDiscount()

// console.log(Object.keys(product2));

// console.log(Object.values(product2));
// console.log(Object.entries(product2));

// for(value of product2){
//     console.log(value);
    
// }

// function a (){
//     console.log("a");
    
// }

// function b (){
//     console.log("b");
    
// }
// b()
// a()


// call back function


// function b(fun){
//     console.log("b");
//     console.log(fun);
//     fun()
    
// }

// b(function(){
//     console.log("a");
    
// })

// for(value in product2){
//     console.log(value);
    
// }
// for(value in product1){
//     console.log(product1[value]);
    
// }


// for(value in product2){
//     console.log(product2[value]);
    
// }

// for each 

// product1.forEach(function(value,index){
//     console.log(value,index);
    
// })


// let product2 = {
//     price:7667,
//     avgRating: 89,
//     totalRevies:45,
//     discount:57,
//     666:"iphone",
//     "#":"rahulchauhan"
    
//     }
//     for(valueofobject.entries(product2)){
//         console.log(value);
        

//     }

    // code start1

    // let arr = [3,4,5,6,7,8] // ... ka mtlab hai spread kardena
    // console.log(arr);
    // console.log(...arr);
    
    // console.log(Math.min(...arr));
    //  // spread operator

    // let a = [1,2]
    // let b = [3,4]
    // let c = [...a,...b] // array merging by spread operator
    // console.log(c);
    // console.log(...c);

    // code start2
    // rest operator-> pack combine kar do

    let product1 = [453,7.7,19,"iphone"]
    const[n,p,...hello] = ["iphone",567,6.9,4,77]
    console.log(hello);

    function add(...numbers){
        console.log(numbers);
        

    }
    console.log(add(4,8,7,95));


    // let {manufactureDetail, ...userKeLiyeDetail} = product2;
    // console.log(userKeLiyeDetail);
    







    
    

    


    
    















