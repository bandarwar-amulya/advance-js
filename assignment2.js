//topic1:custom errors&blueprint
//question-1

// class UnauthorizedAccessError extends Error{
//     constructor(role){
//         super(`Access denied for user role:${role}`)
//         this.name="UnauthorizedAccessError"
//     }
// }

//question-2

// class OutOfStockError extends Error{
//     constructor(productName,requestedQty){
//         super(`Cannot fulfill order: Only ${requestedQty} units requested for ${productName} are currently unavailable.`);
//         this.name="OutOfStockError"
//     }
// }

//question-3

// why using super?
// We use super() to call the constructor of the parent class. 
// If we don't use super(), 
// JavaScript throws a ReferenceError because we cannot use this before calling the parent constructor.

//topic2:Error Propagation & Layered Architecture
//question-1

// async function fetchUserData(userId){
//     try{
//         const response=await fetch(  `https://jsonplaceholder.typicode.com/users/${userId}`);
//         if(!response.ok){
//             throw new Error("user not found");
//         }
//         const user=await response.json();
//         return user
//     }
//     catch(err){
//    throw err
//     }
// }

//question-2

// class ValidationError extends Error {
//   constructor(message) {
//     super(message);
//     this.name = "ValidationError";
//   }
// }
// async function validateAge(age){
//     if(age<18){
//         throw new ValidationError("age must be 18 or above")
//     }
//     return true
// }
// async function submitForm(){
//     try{
//         await validateAge(15);
//     }catch(err){
//         console.log(err.name);
//     console.log(err.message);
//     }   
// }
// submitForm()

//question-3

// async function getuser(){
//     try{
//         const response=await fetch("https://example.com/user");
//     return await response.json();
//     }catch(err){
//         console.log("api failed");
//         throw err;
//     }
// }

//topic3:Graceful Degradation & Fallback Strategies
//question-1

// const user = {
//   name: '',
//   avatar: null,
//   settings: undefined
// };

// const name = user.name || 'Anonymous';
// const avatar = user.avatar ?? 'default-avatar.png';
// const settings = user.settings ?? { theme: 'light' };

// console.log(name);
// console.log(avatar);
// console.log(settings);

//question-2

// try{

// }
// catch(error) {
//   if (error instanceof InvalidInputError) {
//     console.log("Orange warning: Invalid input.");
//   } 
//   else if (error instanceof ProductNotFoundError) {
//     console.log("Red error card: Product not found.");
//   } 
//   else {
//     console.log("Generic banner: Something went wrong.");
//   }
// }