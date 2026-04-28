if(localStorage.getItem("auth")!=="ok"){
    window.location="index.html";
}

function load(page){
    fetch(`pages/${page}.html`)
    .then(r=>r.text())
    .then(html=>{
        content.innerHTML=html;
    });
}

window.onload=()=>load("dashboard");