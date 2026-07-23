function register(){
    waitForInput(5000);
    console.log("register here");
}
function login(){
    console.log("login here");
    waitForInput(3000);
}
function getData(){
    console.log("get data here");
}
function displayData(){
    console.log("display data here");
}
function waitForInput(delay){
const ct=Date.now();
const ms=ct+delay;
while(Date.now()<ms){
    
}
}
register();
login();
getData();
displayData();
console.log("call another App");