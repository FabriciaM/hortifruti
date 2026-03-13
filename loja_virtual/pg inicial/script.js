
import { produtos } from '../dados_produtos.js';

const container = document.querySelector('.container');
// Limpa a área de produtos
const limparProdutos = () => {
    if (container) container.innerHTML = '';
};

// Função que monta a lista de produtos na página, podendo filtrar por seção
const mostrarProdutos = (secaoId = null) => {
    limparProdutos();
    const lista = secaoId
        ? produtos.filter(
              p => p.setor && p.setor.secao && p.setor.secao.idSecao === secaoId
          )
        : produtos;

    lista.forEach(p => {
        const produtoDiv = document.createElement('div');
        produtoDiv.className = 'produto';
        produtoDiv.innerHTML = `
        <div class="card">
            <img src="../${p.caminhoImagem}" alt="${p.caminhoImagem}">
            <h3 class="nome-produto">${p.descricao}</h3>
            <p class="descricao-detalhada">${p.descricaoDetalhada}</p>
            <h3 class="valor-produto">R$${p.valorUnitario.toFixed(2)} ${p.unidade}</h3>
            <button class="btn-adicionar">Adicionar ao Carrinho</button>
        </div>
        `;

        const btnAdd = produtoDiv.querySelector('.btn-adicionar');
        btnAdd.addEventListener('click', () => {
            adicionarAoCarrinho(p);
            // se quiser navegar automaticamente para o carrinho descomente a linha abaixo
            // window.location.href = "../carrinho/index.html";
        });

        container.appendChild(produtoDiv);
    });
};

// reúne seções únicas a partir da lista de produtos
const selecaoSecoes = () => {
    const mapSecoes = new Map();
    produtos.forEach(p => {
        const secao = p.setor && p.setor.secao;
        if (secao) mapSecoes.set(secao.idSecao, secao);
    });
    return Array.from(mapSecoes.values());
};

// constrói menu usando filter para cada clique
const criarMenuSecoes = () => {
    const divMenuSecoes = document.querySelector('#nome-secao');
    if (!divMenuSecoes) return;

    divMenuSecoes.innerHTML = '';
    const secoes = selecaoSecoes();
    secoes.forEach(s => {
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = s.nomeSecao;
        link.dataset.id = s.idSecao;
        link.addEventListener('click', e => {
            e.preventDefault();
            const id = parseInt(e.currentTarget.dataset.id, 10);
            mostrarProdutos(id);
        });
        divMenuSecoes.appendChild(link);
    });
};

// --- carrinho -----------------------------------------------------------------
const adicionarAoCarrinho = (produto) => {
    // recupera array do localStorage ou inicializa vazio
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const existente = carrinho.find(item => item.idProduto === produto.idProduto);
    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }
    localStorage.setItem('carrinho', JSON.stringify(carrinho));

     // atualiza número do carrinho
    atualizarQuantidadeCarrinho();
};

// botão "Todos os Produtos" para remover filtro
const botaoTodos = document.querySelector('.btntodos-produtos');
if (botaoTodos) botaoTodos.addEventListener('click', () => mostrarProdutos());


/* QUANTIDADE ITENS CARRINHO */
// atualiza número de itens no ícone do carrinho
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

// executa quando a página carregar
document.addEventListener('DOMContentLoaded', atualizarQuantidadeCarrinho);


/* BARRA DE PESQUISA */
const campoPesquisa = document.querySelector("#campo-pesquisa");
const btnPesquisar = document.querySelector(".btn-pesquisa");

// adiciona um evento no botão para executar a função quando clicar
if (btnPesquisar && campoPesquisa) {
    btnPesquisar.addEventListener("click", pesquisarProdutos);
}

// função responsável por pesquisar os produtos
function pesquisarProdutos() {
    if (!campoPesquisa) return;

    // pega o texto digitado no input e transforma em minúsculo
    // isso evita problemas com letras maiúsculas e minúsculas
    const texto = campoPesquisa.value.toLowerCase();

    // cria um novo array com os produtos que correspondem à pesquisa
    const produtosFiltrados = produtos.filter(produto =>
        // verifica se a descrição do produto contém o texto digitado
        produto.descricao.toLowerCase().includes(texto) ||
        // ou verifica se a descrição detalhada contém o texto digitado
        produto.descricaoDetalhada.toLowerCase().includes(texto)
    );

    // verifica se o array produtosFiltrados está vazio
    // ou seja, se nenhum produto corresponde à pesquisa
    if (produtosFiltrados.length === 0) {
        container.innerHTML = "<p>Nenhum produto encontrado</p>";
        return;
    }

    //mostrar resultados filtrados
    container.innerHTML = '';
    produtosFiltrados.forEach(p => {
        const produtoDiv = document.createElement('div');
        produtoDiv.className = 'produto';
        produtoDiv.innerHTML = `
        <div class="card">
            <img src="../${p.caminhoImagem}" alt="${p.caminhoImagem}">
            <h3 class="nome-produto">${p.descricao}</h3>
            <p class="descricao-detalhada">${p.descricaoDetalhada}</p>
            <h3 class="valor-produto">R$${p.valorUnitario.toFixed(2)} ${p.unidade}</h3>
            <button class="btn-adicionar">Adicionar ao Carrinho</button>
        </div>
        `;

        const btnAdd = produtoDiv.querySelector('.btn-adicionar');
        btnAdd.addEventListener('click', () => {
            adicionarAoCarrinho(p);
        });

        container.appendChild(produtoDiv);
    });
}

// inicializar
mostrarProdutos();
criarMenuSecoes();


