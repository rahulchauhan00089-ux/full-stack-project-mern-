// let pro1Name = "tshirt"
// let pro1Price = 5234
// console.log(pro1Name,pro1Price);

// let pro2Name = "lower"
// let pro2Price = 123

// console.log(pro2Name,pro2Price);

// let pro3Name = "cap"
// let pro3Price = 45
// console.log(pro3Name,pro3Price);

// let products = ["tshirt","lower","cap","shoes"]
// console.log(products[2]);
// console.log(products[1]);
// console.log(products[0]);

// console.log(products[2],products[1]);

// console.log(products[products.length-1]);

// console.log(products.at(-3));

// code

// let products = ["tshirt","lower","cap","shoes"]
// for(let i = 0;i<products.length;i++){
//     console.log(products[i])
     

// }

// nested array
let products1 = [["tshirt",566],["lower",548],["cap",689]]
for(let i = 0;i<products1.length;i++){

    // console.log(products1[i])
    // console.log(products1[0][0])
    // console.log(products1[0])

    console.log(products1[i][1]); // wrong tarika->mtlb lec 33 mai hoga sahi tarika
    
    let products = ["tshirt","lower","shoes"]
    products.push("heloobaby") // end mai add karta hai
    products.pop();// llast se delete karo
    products.unshift("rahul") // start mai add karta hai
    
    products.shift() // start se delete  karta hai
    
    
    console.log(products);
    



}










