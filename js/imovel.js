const linkAPI = "https://690f565745e65ab24ac355d4.mockapi.io/api/imoveis";

// Chama a função (usando hoisting)
buscarDadosAPI();



function buscarDadosAPI() {
    const imovelId = new URLSearchParams(window.location.search).get('id');
    fetch(`${linkAPI}/${imovelId}`)
        // Verifica o status e converte para JSON
        .then((response) => {
            if (response.status == 404) {
                throw new Error("Página não encontrada");
            }
            return response.json();
        })
        // Mostra os dados
        .then((dados) => {
            mostrarDadosImovel(dados);
        })
        .catch((error) => {
            console.error("Erro ao buscar dados da API:", error);
            alert("Não foi possível carregar os imóveis da API. Exibindo imóveis padrão.");
        });
}

function mostrarDadosImovel(dados){
    const imovel = document.querySelector("main")
    //Título
    const titulo = document.createElement("h2");
    titulo.textContent = dados.titulo;
    imovel.appendChild(titulo);

    //Imagem
    const img = document.createElement("img")
    img.setAttribute("src", dados.fotos[0]);
    imovel.appendChild(img)

    //Descrição
    const descricao = document.createElement("p");
    descricao.textcontent = dados.descricao;
    imovel.appendChild(descricao);

    //Valor
    const valor = document.createElement("h2");
    valor.textcontent = dados.valor.toLocaleString('pt-BR',{
        style: 'currency',
        currency: 'BRL'
    });
    imovel.appendChild(valor);

    //Endereço
    const endereco = document.createElement("p");
    endereco.textContent = dados.location;
    imovel.appendChild(endereco);

    //Mapa
    const mapa = document.createElement("iframe");
    mapa.setAttribute("src", dados.mapa);
    imovel.appendChild(mapa);
}