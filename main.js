function validarlogin(event) {
event.preventDefault()

const usuarioValido = "admin"
const senhaValida = "123"

const usuarioInput = document.getElementById("usuario")
 const senhaInput = document.getElementById("password")
 const mensagemErro = document.getElementById("mensagemErro")
 mensagemErro.textContent = ""

const usuario = usuarioInput.value 
const senha = senhaInput.value

console.log(usuario, senha)

if(usuario===usuarioValido && senha===senhaValida){
    alert("Login realizado com sucesso! Redirecionando...")
    window.location.href='cadastro.html'
}else{
    mensagemErro.textContent= "Credenciais Inválidas"
    usuarioInput.focus()
    usuarioInput.value = ""
    senhaInput.value= ""
}

} 

function salvarCadastro(event){
    //evitar o envio padrão do formulário
    event.preventDefault()

    //Coletar os dados do formulário
    const nome= document.getElementById("nome").value
    const email= document.getElementById("email").value
    const datanasc= document.getElementById("datanasc").value
    const escolaridade= document.getElementById("escolaridade").value
    const genero= document.querySelector("input[name='genero']:checked")?.value
    const habilidadeSelecionadas= document.querySelectorAll("input[name='habilidade']:checked")
    
    const habilidade= Array.from(habilidadeSelecionadas).map(x => x.value)

    //Criar o meu Objeto
    const usuario = {
        nome,
        email,
        datanasc,
        escolaridade,
        genero,
        habilidade
    }

    //Armazenar em LocalStoreg os dados do cadastro
    localStorage.setItem("usuarioCadastro", JSON.stringify(usuario))
    alert("Cadastro Efetuado com Sucesso!")
    console.log(usuario);
}