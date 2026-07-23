function register(){

    setTimeout(()=>{
console.log("register here");
    },6000);
   
    
}
function login(){
    setTimeout(()=>{
        console.log("login here");
    },3000);
}
function getData(){
    setTimeout(()=>{
        console.log("getData here");
    },2000);
}
function displayData(){
    setTimeout(()=>{
        console.log("displayData here");
    },1000);
}


register();
login();
getData();
displayData();
console.log("call another App");