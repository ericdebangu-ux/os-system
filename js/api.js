const API_URL = "COLE_SUA_URL_AQUI";

async function getOS(){
    const r = await fetch(API_URL);
    return await r.json();
}

async function saveOS(data){
    await fetch(API_URL,{
        method:"POST",
        body:JSON.stringify(data)
    });
}