/** Criando a Lista no computador Localmente  */
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// SAVE local Storage
function saveToStorage() {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// CREATE
function createUsuario(usuario) {

    usuario.id = Date.now();/** Será gerado utulizando o modelo de relógio atômico com maior precisão e extenso */
    usuarios.push(usuario);
    saveToStorage();
    listarUsuarios();
}

// Exibe todos os Usuários
function listarUsuarios() {
    const lista = document.getElementById("listaUsuarios");
    lista.innerHTML = "";// Gera um inicio vazio

    usuarios.forEach(usuario => {
        const li = document.createElement("li");
        li.innerHTML = `
            Id: ${usuario.id} - <strong>${usuario.nome}</strong> - ${usuario.email} - ${usuario.idade} anos, Última Atualização: ${usuario.dataCriacao}
            <button onclick="editarUsuario(${usuario.id})">
            Editar</button>
            <button onclick="deleteUsuario(${usuario.id})">
            Excluir</button>
        `;
        lista.appendChild(li);
    });
}



// UPDATE (completa)
function updateUsuario(id, novoUsuario) {
    usuarios = usuarios.map(usuario => usuario.id === id ? { ...novoUsuario, id } : usuario);
    saveToStorage();
    listarUsuarios();
}

// PATCH (parcial)
function patchUsuario(id, campo, valor) {
    usuarios = usuarios.map(usuario =>
        usuario.id === id ? { ...usuario, [campo]: valor } : usuario
    );
    saveToStorage();
    listarUsuarios();
}

// DELETE
function deleteUsuario(id) {
    usuarios = usuarios.filter(usuario => usuario.id !== id);
    saveToStorage();
    listarUsuarios();
}

// Editar (carrega no formulário)
function editarUsuario(id) {
    const usuario = usuarios.find(u => u.id === id);
    if (usuario) {
        document.getElementById("usuarioId").value = usuario.id;
        document.getElementById("nome").value = usuario.nome;
        document.getElementById("email").value = usuario.email;
        document.getElementById("idade").value = usuario.idade;
    }
}

// Submissão do formulário
document.getElementById("formUsuario").addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("usuarioId").value;
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const idade = document.getElementById("idade").value;

    atualizacao  = dataAtual();/** Chama a função com a data do sistema */

    const usuario = { id: id, nome, email, idade, atualizacao };

    if (id) {
        updateUsuario(Number(id), usuario);
    } else {
        createUsuario(usuario);
    }

    this.reset();// Limpa os Campos
    document.getElementById("usuarioId").value = "";
});

// Inicialização
listarUsuarios();

// Login do Usuário
function loginUsuario(){
    const login = document.getElementById("login");
    const emailDigitado = document.getElementById("email").value;
    const idade = document.getElementById("idade").value;
    /*** Percorre todos os usuários */
    usuarios.forEach(usuario=>{
        if(emailDigitado == usuario.email){
            login.innerHTML = `Bem Vindo, ${usuario.nome}`;
        }
        else{
            login.innerHTML = `E-mail Inválido!`;
        };
});
}

/** Criação do campo com a data Atualizando */
function dataAtual(){        
        const hoje = new Date();// Pega Data atual
        const data = hoje.toLocaleDateString('pt-BR'); 
        const hora = hoje.toLocaleTimeString('pt-BR');
        Atualizacao = data+" - "+hora;
        return Atualizacao;
}