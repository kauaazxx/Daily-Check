const key = "d83ecda77bcd8e437402c1139c426e60";

async function buscarCidade(cidade) {
    if (!cidade) {
        alert("Digite uma cidade!");
        return;
    }

    try {
        const dados = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`
        ).then(res => res.json());

        if (dados.cod !== 200) {
            alert("Cidade não encontrada!");
            return;
        }

        document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name;
        document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "°C";
        document.querySelector(".texto-previsao").innerHTML = dados.weather[0].description;
        document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity + "%";
        document.querySelector(".img-previsao").src =
            "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";

    } catch (erro) {
        console.error(erro);
        alert("Erro ao buscar clima");
    }
}

function cliqueNoBotao() {
    const cidade = document.querySelector(".input-cidade").value.trim();
    buscarCidade(cidade);
}

function abrirModal() {
    document.querySelector("#modal-tarefa").style.display = "flex";
}

function fecharModal() {
    document.querySelector("#modal-tarefa").style.display = "none";
}

async function salvarTarefa() {
    const nome = document.querySelector("#nome").value;
    const dataComeco = document.querySelector("#dataComeco").value;
    const dataTermino = document.querySelector("#dataTermino").value;
    const descricao = document.querySelector("#descricao").value;
    const imagem = document.querySelector("#imagem").value;
    if (!nome || !dataComeco || !dataTermino || !descricao || !imagem) {
        alert("Preencha todos os campos!");
        return;
    }

    if (new Date(dataTermino) < new Date(dataComeco)) {
        alert("Data de término não pode ser antes do início!");
        return;
    }

    const novaTarefa = {
        nome,
        dataComeco,
        dataTermino,
        descricao,
        imagem
    };

    try {
        const res = await fetch("http://localhost:3000/tarefas/cadastrar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novaTarefa)
        });

        if (!res.ok) throw new Error();

        alert("Tarefa salva com sucesso!");

        fecharModal();
        limparCampos();

        carregarCards();

    } catch (erro) {
        console.error(erro);
        alert("Erro ao salvar tarefa");
    }
}

function limparCampos() {
    document.querySelector("#nome").value = "";
    document.querySelector("#dataComeco").value = "";
    document.querySelector("#dataTermino").value = "";
    document.querySelector("#descricao").value = "";
    document.querySelector("#imagem").value = "";
}

async function carregarCards() {
    const container = document.querySelector("#lista-tarefas");

    if (!container) return;

    container.innerHTML = "";

    try {
        const dados = await fetch("http://localhost:3000/tarefas/listar")
            .then(res => res.json());

        // vazio
        if (dados.length === 0) {
            container.innerHTML = "<p>Nenhuma tarefa cadastrada</p>";
            return;
        }

        dados.forEach(tarefa => {
            container.innerHTML += `
                <div class="card-tarefa">
                    <img src="${tarefa.imagem}" onerror="this.src='https://picsum.photos/300/150'">
                    <h4>${tarefa.nome}</h4>
                    <p style="font-size: 12px">${tarefa.descricao}</p>
                </div>
            `;
        });

    } catch (erro) {
        console.error(erro);
        container.innerHTML = "<p>Erro ao carregar tarefas</p>";
    }
}