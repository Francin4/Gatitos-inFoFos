const cardContainer = document.querySelector('.cards-container');
iniciarBusca();

async function iniciarBusca() {
    const resposta = await fetch('data.json');
    const dados = await resposta.json();

    const campo = document.getElementById('search-input');
    const query = campo && campo.value ? campo.value.trim().toLowerCase() : '';

    const resultados = query
        ? dados.filter(d => (`${d.nome_da_raca} ${d.descricao} ${d.tempo_de_vida}`).toLowerCase().includes(query))
        : dados;

    if (!resultados || resultados.length === 0) {
        cardContainer.innerHTML = '<p>Nenhum resultado encontrado.</p>';
        return;
    }

    cardContainer.innerHTML = resultados
        .map(d => `
            <article class="card">
                <img class="card__image" src="${d.url_imagem}" alt="Imagem de um ${d.nome_da_raca}/>
                <h3 class="card__title"><strong>${d.nome_da_raca}</strong></h3>
                <p class="card__year">Expectativa de vida: </br> ${d.tempo_de_vida}</p>
                <p class="card__description">${d.descricao}</p>
                <a class="card__link" href="${d.link_oficial}" target="_blank">Saiba mais</a>
            </article>
        `)
        .join('');
}


  window.onscroll = function () {
    const botao = document.getElementById("btnTopo");
    if (document.documentElement.scrollTop > 300) {
      botao.style.display = "block";
    } else {
      botao.style.display = "none";
    }
  };

  document.getElementById("btnTopo").onclick = function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
