function cadastrar(){
    let nomeUsu = document.getElementById("nome").value 
    if(nomeUsu == ""){
        alert("Digite algo valido")
    } else{
        localStorage.setItem("nomeUsu", nomeUsu)
        console.log('Salvo')
        window.location.href = "index.html"
    }
}


window.addEventListener("load", function (){
    const usuario = localStorage.getItem("nomeUsu")

    if(usuario){
        document.getElementById("exibirNome").textContent = usuario
    }else{
        document.getElementById("exibirNome").textContent = ""
    }

})