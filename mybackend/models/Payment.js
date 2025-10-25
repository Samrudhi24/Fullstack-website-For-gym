const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  razorpay_order_id: String,
  razorpay_payment_id: String,
  razorpay_signature: String,
  email: String,
  amount: Number,  // You should pass the amount from frontend
  paymentDate: { type: Date, default: Date.now },
});

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;





//In Js Function  hosting is used for like

// saymyName("Radha");


// function saymyName(finalname){
//   console.log(finalname);
// }

//but

// name("Radha"); 
// name();                     //Not Allowed;
// let name= function(){
//   console.log("Radha");
// }


//Variable Hosting:
// console.log(age);  //it runs but output is undefined;
// var age=21;

//console.log(Math.abs(-5));            convert -5 into 5 and 5 keep remain 5;
//console.log(Math.random());            print any random value between 0 to 1;
//console.log(ceil(1.9));         print big number just above 1 i e 2;
//console.log(floor(1.5));     print small number just  below 1;



//Clone the Object:

//Spread Operator



// let src{
//   age:12,
//   wt:120,
//   ht:180;


// };

// let dest={...src};
//src.age:90;              //Changes in src object not affected on dest object; its clonning;
// console.log("src",src);
// console.log("dest",dest);


//Assign method:
//let src{
//   age:12,
//   wt:120,
//   ht:180;


// };
// let src2{
//   value:10,
//   name:"Radha";
// }
//let dest=object.assign({},src,src2);
// console.log("src",src);
// console.log("dest",dest);


//Iteration Method:

//let src{
//   age:12,
//   wt:120,
//   ht:180;

//};
//let dest={};
//for(let key in src){
//let newkey=key;
//let newvalue=src[key];
//insert new key and value to create a clone;
//src[newkey]=newvalue;

//}
// console.log("src",src);
// console.log("dest",dest);           change in src not made change in dest;



//Garbage Collector Used for freeup unuse memory and we can not control it;


//PROMISES IN JS;
// let promise=new promise((resolve,reject)=>{
//   let success=true;
//   if(success){
//       resolve("fullfilled");

//   }
//   else{
//     reject("error");
//   }

// });
// promise.then((message)=>{
//   console.log("this is message "+message);

// }).catch((error)=>{
//   console.log("error"+error);
// })




