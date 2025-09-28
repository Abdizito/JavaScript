let noInternateError = Error("There is no internet. Please enable it ")
try{
function randomString(length) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// 10 console logs with random strings
console.log(randomString(10));
console.log(randomString(10));
console.log(randomString(10));
console.log(randomString(10));
let firstName
// throw noInternateError
console.log(randomString(10));
console.log(randomString(10));
console.log(randomString(10));
console.log(randomString(10));
console.log(randomString(10));
console.log(randomString(10));
} catch(error){
  console.log("error.message");
} finally{
  console.log("I am the last message");
}