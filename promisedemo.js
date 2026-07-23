function register(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve();
            console.log("register here");
        },6000);
    }); 
}
function login(cb){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            reject();
            console.log("login here");
        },3000);
    });
}
function getData(cb){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("getData here");
            resolve();
        },2000);
    });
}
function displayData(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("displayData here");
            resolve();
        },1000);
    });
   
}

// //callback hell
// register().then(login).then(getData).then(displayData).catch((err)=>{console.log("Error=",err)});

async function test(){
    try{
        await register();
        await login();
        await getData();
        await displayData();
    } catch (error) {
        console.log("Error=", error);
    }
}

test();

console.log("call another App");