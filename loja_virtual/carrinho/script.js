// script de carrinho de compras

// seleciona elementos do DOM que serão usados no carrinho
const containerCarrinho = document.querySelector('.carrinho-container');
const totalCarrinhoEl = document.querySelector('.total-carrinho');
const freteEl = document.querySelector('.valor-frete');
const totalPagarEl = document.querySelector('.total-pagar');

// função que retorna o carrinho armazenado no localStorage ou array vazio
const obterCarrinho = () => JSON.parse(localStorage.getItem('carrinho')) || [];

// função que renderiza os itens do carrinho na página
const renderizarCarrinho = () => {
    const carrinho = obterCarrinho();
    let total = 0;
    freteEl.textContent = '00.00';

    // limpa o container para evitar duplicatas na renderização
    containerCarrinho.innerHTML = '';

    if (carrinho.length === 0) {
        // exibe mensagem quando o carrinho está vazio
        containerCarrinho.innerHTML = '<p>Seu carrinho está vazio.</p>';
    } else {
        // percorre cada item e cria elementos correspondentes
        carrinho.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'item-carrinho';
            itemDiv.innerHTML = `
                <img src="../${item.caminhoImagem}" alt="${item.descricao}" width="60">
                <div class="nome-valor">
                <span class="nome-carrinho">${item.descricao}</span>
                <span class="preco-carrinho">R$ ${item.valorUnitario.toFixed(2)} ${item.unidade}</span>
                </div>
                Qntd:<input type="text" class="qtd-carrinho" value="${item.quantidade}" min="0" data-id="${item.idProduto}">
                <span class="preco-carrinhoTotal">R$ ${(item.valorUnitario * item.quantidade).toFixed(2)}</span>
                <button class="remover-item" data-id="${item.idProduto}">x</button>
            `;
            containerCarrinho.appendChild(itemDiv);
            total += item.valorUnitario * item.quantidade;

            atualizarQuantidadeCarrinho()
        });
    }
    // atualiza valores totais no DOM
    totalCarrinhoEl.textContent = ' R$' + total.toFixed(2);
    totalPagarEl.textContent = ' R$' + (total + parseFloat(freteEl.textContent)).toFixed(2);
};

containerCarrinho.addEventListener('keypress', e => {

    if(e.target.classList.contains('qtd-carrinho') && e.key === 'Enter'){

        const id = parseInt(e.target.dataset.id);
        const novaQtd = parseInt(e.target.value);

        let carrinho = obterCarrinho();

        // se quantidade for 0 remove o item
        if(novaQtd === 0){
            carrinho = carrinho.filter(item => item.idProduto !== id);
        }else{
            carrinho = carrinho.map(item => {
                if(item.idProduto === id){
                    item.quantidade = novaQtd;
                }
                return item;
            });
        }

        salvarCarrinho(carrinho);
        renderizarCarrinho();
    }

});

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

// salva o carrinho no localStorage
const salvarCarrinho = carrinho => localStorage.setItem('carrinho', JSON.stringify(carrinho));

// remove item do carrinho pelo id
const removerItem = id => {
    let carrinho = obterCarrinho();
    carrinho = carrinho.filter(item => item.idProduto !== id);
    salvarCarrinho(carrinho);
    renderizarCarrinho();
    atualizarQuantidadeCarrinho();
};

// delegação de clique para botões de remoção
containerCarrinho.addEventListener('click', e => {
    if (e.target.classList.contains('remover-item')) {
        const id = parseInt(e.target.dataset.id, 10);
        removerItem(id);
    }
});

// botão para esvaziar carrinho
const botaoLimpar = document.getElementById('botao-limpar');
if (botaoLimpar) {
    botaoLimpar.addEventListener('click', () => {
        localStorage.removeItem('carrinho');
        renderizarCarrinho();
        atualizarQuantidadeCarrinho();
    });
}

const btnContinuar = document.querySelector('#continuar-compra');
btnContinuar.addEventListener('click', e => {
    const link = document.createElement('a');
    link.href = '../pg inicial/index.html'; 
    link.click();
});


const btnFinalizar = document.querySelector('#finalizar-compra');
if(btnFinalizar){
    btnFinalizar.addEventListener('click', () => {

        const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

        if(carrinho.length === 0){
            alert("Seu carrinho está vazio!");
            return;
        }

        const usuarioCadastrado = localStorage.getItem('usuarioCadastrado');
        if(!usuarioCadastrado){
            alert("Faça o cadastro primeiro!");
            window.location.href = "../cadastro/index.html";
        }else{
            alert("Compra finalizada com sucesso!");
            // limpa carrinho
            localStorage.removeItem('carrinho');
            // remove cadastro
            localStorage.removeItem('usuarioCadastrado');
            // volta para loja
            window.location.href = "../pg inicial/index.html";
        }
    });
}

// inicialização após carregar DOM
document.addEventListener('DOMContentLoaded', renderizarCarrinho);
