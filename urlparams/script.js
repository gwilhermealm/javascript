const enviar = document.getElementById('enviar');
let nome = document.getElementById('nome');
let span = document.getElementById('meu-nome');
let urlParams = new URLSearchParams(window.location.search);
let nomeparm= urlParams.get('nome');
let idadeparm= urlParams.get('idade');
if (nomeparm) {
    span.textContent = nomeparm+' e minha idade é '+idadeparm;
}

if (nomeparm) {
    nome.value = nomeparm;
}

enviar.addEventListener('click', ()=>{
    let nomeValue = nome.value;

    window.location.href = `perfil.html?nome=${nomeValue}&idade=20`;
    
})
//proximo passo criar funçao login e cadastrar salvos no localStorage
