//question-1
// function verifyUserCredentials(username, password){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//           if(username==="admin" && password==="secret123"){
//             resolve("🔓 Access granted successfully.");
//           }else{
//             reject("❌ Security violation: Invalid credentials.")
//           }
//         },1500)
//     })
// }
// verifyUserCredentials("admin","secret1234")
// .then((msg)=>{
//     console.log(msg)
// })
// .catch((err)=>{
//     console.log(err)
// })

// //question-2
// function executeSecureGatewayCall(transactionAmount){
//     return new Promise((res,rej)=>{
//          if(transactionAmount<=0){
//         rej("Transaction failed: Null value detected.")
//     }
// setTimeout(()=>{
//   if(transactionAmount>0){
//        res(`TXN-${Math.floor(Math.random() * 100000)}`)
//         }
// })   
//     },1000)
// }
// executeSecureGatewayCall(490)
// .then((data)=>{
//     console.log(data)
// })
// .catch((err)=>{
//     console.log(err);
// })
// .finally(()=>{
//     console.log("Gateway connection terminated.")
// })

//question-3

// fetch("https://jsonplaceholder.typicode.com/posts/1")
//   .then(response => response.json())
//   .then(post => {
//     console.log(`Post Title: ${post.title}`);
//     return post.userId;
//   })
//   .then(userId => {
//     console.log(`Associated User Account: ${userId}`);
//   })
//   .catch(error => {
//     console.error("Error:", error);
//   });

//question-4

// fetch("https://jsonplaceholder.typicode.com/users/2")
//   .then(response => response.json())
//   .then(user => {
//     console.log(`Account Name: ${user.name}`);

//     return fetch(
//       `https://jsonplaceholder.typicode.com/todos?userId=${user.id}`
//     );
//   })
//   .then(response => response.json())
//   .then(todos => {
//     console.log(`Total Assigned Todos: ${todos.length}`);
//   })
//   .catch(error => {
//     console.error("Error:", error);
//   });

//question-5

// async function loadUserDashboardProfile() {
//   try {
//     const response = await fetch(
//       "https://jsonplaceholder.typicode.com/users/4"
//     );

//     const user = await response.json();

//     console.log(`Name: ${user.name}`);
//     console.log(`City: ${user.address.city}`);
//     console.log(`Company: ${user.company.name}`);
//   } catch (error) {
//     console.error("Error:", error);
//   }
// }

// loadUserDashboardProfile();

//question-6

// async function compileSystemMetrics(){
// try{
//  const response=await fetch("https://jsonplaceholder.typicode.com/todos");

//   const todos=await response.json();

//   const incomplete=todos.filter((task)=>{
//    return task.completed===false
//   })

// const count=incomplete.length;
// console.group(`System Health Check -> Incomplete Workload Remaining: ${count} elements..`);

// }catch(err){
//   console.log("Error:",err)
// }
// }
// compileSystemMetrics()
 