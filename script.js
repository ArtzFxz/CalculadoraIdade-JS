document.addEventListener("DOMContentLoaded", function () {
    carregarUsuarios();
});

function calcularIdade(event) {
    event.preventDefault();

    const dadosUsuario = pegarValores();

    const idadeCalculada = calcular(
        dadosUsuario.dia,
        dadosUsuario.mes,
        dadosUsuario.ano
    );

    const classificacao = classificarIdade(idadeCalculada);

    const usuarioFinal = organizarDados(
        dadosUsuario,
        idadeCalculada,
        classificacao
    );

    cadastrarUsuario(usuarioFinal);
    carregarUsuarios();

    event.target.reset();
}

function pegarValores() {
    const nome = document.getElementById("nome").value.trim();
    const dia = parseInt(document.getElementById("dia-nascimento").value);
    const mes = parseInt(document.getElementById("mes-nascimento").value);
    const ano = parseInt(document.getElementById("ano-nascimento").value);

    return {
        nome: nome,
        dia: dia,
        mes: mes,
        ano: ano
    };
}

function calcular(dia, mes, ano) {
    const hoje = new Date();
    let idade = hoje.getFullYear() - ano;

    const mesAtual = hoje.getMonth() + 1;
    const diaAtual = hoje.getDate();

    if (
        mesAtual < mes ||
        (mesAtual === mes && diaAtual < dia)
    ) {
        idade--;
    }

    return idade;
}

function classificarIdade(idade) {
    if (idade <= 12) return "Criança";
    if (idade <= 17) return "Adolescente";
    if (idade <= 65) return "Adulto";
    return "Idoso";
}

function organizarDados(dadosUsuario, idade, classificacao) {
    return {
        ...dadosUsuario,
        dataNascimento: `${dadosUsuario.dia}/${dadosUsuario.mes}/${dadosUsuario.ano}`,
        idade: idade,
        classificacao: classificacao
    };
}

function cadastrarUsuario(usuario) {
    let lista = [];
    const dadosSalvos = localStorage.getItem("usuariosCadastrados");

    if (dadosSalvos) {
        lista = JSON.parse(dadosSalvos);
    }

    lista.push(usuario);

    localStorage.setItem(
        "usuariosCadastrados",
        JSON.stringify(lista)
    );
}

function carregarUsuarios() {
    const tabela = document.getElementById("corpo-tabela");
    const dadosSalvos = localStorage.getItem("usuariosCadastrados");

    let lista = dadosSalvos ? JSON.parse(dadosSalvos) : [];

    if (lista.length === 0) {
        tabela.innerHTML = `
            <tr class="linha-mensagem">
                <td colspan="6">Nenhum registro encontrado!</td>
            </tr>
        `;
        return;
    }

    montarTabela(lista);
}

function montarTabela(lista) {
    const tabela = document.getElementById("corpo-tabela");
    let linhas = "";

    lista.forEach(function (pessoa) {
        linhas += `
        <tr>
            <td data-cell="Nome">${pessoa.nome}</td>
            <td data-cell="Data de nascimento">${pessoa.dataNascimento}</td>
            <td data-cell="Idade">${pessoa.idade} anos</td>
            <td data-cell="Faixa etária">${pessoa.classificacao}</td>
        </tr>
        `;
    });

    tabela.innerHTML = linhas;
}

function deletarRegistros() {
    if (confirm("Deseja realmente apagar todo histórico?")) {
        localStorage.removeItem("usuariosCadastrados");
        carregarUsuarios()
    }
}