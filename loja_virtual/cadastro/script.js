// função que consulta o ViaCEP e exibe os campos resultados
const formulario = document.querySelector('.form');
const container = document.querySelector('.container')
const btnsCadastros = document.querySelector('.btnsCadastros')

function buscarCep(cep) {
    if (!cep) return;
    const apenasNums = cep.replace(/\D/g, '');
    if (apenasNums.length < 8) return;

    fetch(`https://viacep.com.br/ws/${apenasNums}/json/`)
        .then(resposta => resposta.json())
        .then(data => {
            document.getElementById('result').innerHTML = `
                <input type="text" value="${data.logradouro}" class="logadouro" disabled>
                <input type="text" value="${data.bairro}" class="bairro" disabled>
                <input type="text" class="numero" placeholder="Número*" required>
                <input type="text" class="complemento" placeholder="Complemento">
                <input type="text" value="${data.localidade}" class="estado" disabled>
                <input type="text" value="${data.uf}" class="sigla" disabled>
            `;
        })
        .catch(err => console.error('Erro ao consultar CEP:', err));
}

// escuta o campo CEP e dispara a busca quando o usuário para de digitar
const cepInput = document.getElementById('cep');
let debounceTimer;
if (cepInput) {
    cepInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => buscarCep(cepInput.value), 500);
    });
}


/* BOTÂO LIMPAR */
const btnlimpar = document.querySelector('.btn-limpar');
if (btnlimpar) {
    btnlimpar.addEventListener('click', e => {
        e.preventDefault();
        // se houver um <form> use reset(), caso contrário limpe os inputs manualmente
        if (formulario && typeof formulario.reset === 'function') {
            formulario.reset();
        } 
        const resultado = document.getElementById('result');
        if (resultado) resultado.innerHTML = '';
    });
}

/* BOTÃO CADASTRAR */
const btnCadastrar = document.querySelector('.btn-cadastrar');

if (btnCadastrar) {
    btnCadastrar.addEventListener('click', e => {
        e.preventDefault();

        const inputs = document.querySelectorAll('#nome, #cpf, #telefone, #email, #cep, #senha, .numero');
        let camposVazios = false;

        inputs.forEach(input => {
            if (input.value.trim() === '') {
                camposVazios = true;
            }
        });

        if (camposVazios) {
            alert("Preencha todos os campos obrigatórios!");
            return;
        }
         
        // salva cadastro
        localStorage.setItem('usuarioCadastrado', 'true');

        alert("Cadastro feito com sucesso!");

        // redireciona
        window.location.href = "../pg inicial/index.html";
        
    });
    atualizarQuantidadeCarrinho()
}

/* Quantidade itens carrinho */
function atualizarQuantidadeCarrinho(){

    const spanQtd = document.querySelector('#quantidade-itens');

    if(!spanQtd) return;

    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    let totalItens = 0;

    carrinho.forEach(item => {
        totalItens += item.quantidade;
    });

     if(totalItens > 99){
        spanQtd.textContent = "+99";
    }else{
        spanQtd.textContent = totalItens;
    }
}
