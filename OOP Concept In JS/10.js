function getdata(){
    return new Promise(resolve =>{
        setTimeout(()=>{
                resolve("response Recived");
        },3000)

    });

    async function load(){
        let res = await getdata();
        console.log("hello");
        console.log(res);
    }

 
}
 load();