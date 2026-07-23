function register(cb){

    setTimeout(()=>{
console.log("register here");
cb();
    },6000);
   
    
}
function login(cb){
    setTimeout(()=>{
        console.log("login here");
        cb();
    },3000);
}
function getData(cb){
    setTimeout(()=>{
        console.log("getData here");
        cb();
    },2000);
}
function displayData(){
    setTimeout(()=>{
        console.log("displayData here");
    },1000);
}

//callback hell
register(()=>{
    login(()=>{
        getData(()=>{
            displayData();
        });
    });
});

console.log("call another App");