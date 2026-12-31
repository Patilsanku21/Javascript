 let timer = setInterval(function(){
    console.log("Timer After Every 2 seconds");
    
},2000);
setTimeout(function(){
    clearInterval(timer);
    
},10000);