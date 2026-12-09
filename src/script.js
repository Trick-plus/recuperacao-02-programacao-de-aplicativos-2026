let visitas = [
    {
        id: 1,
        empresa: "Cerâmica Vale Azul",
        cidade: "Tijucas",
        area: "Produção",
        turma: "DS 2026",
        responsavel: "Ana Ribeiro",
        data: "2026-12-15",
        horario: "08:30",
        vagas: 20,
        observacoes: "Usar calçado fechado."
    },
    {
        id: 2,
        empresa: "Centro Logístico Horizonte",
        cidade: "Itajaí",
        area: "Logística",
        turma: "LOG 2026",
        responsavel: "Marcos Lima",
        data: "2026-12-17",
        horario: "13:45",
        vagas: 16,
        observacoes: ""
    }
];

var id = 3
function mostrarVisitas() {
    let listaVisitas = document.getElementById("lista-visitas");


    listaVisitas.innerHTML = "";
    for (var visita of visitas.reverse()) {
        const dataFormatada = visita.data.split("-").reverse().join("/");
        listaVisitas.innerHTML += `
          <li class  = "lilite">
                    <div class = "dale"><p class="area">${visita.area}</divi>
                        <h3 class="empresa">${visita.empresa}</h3>
                    <div>
                        <p>${visita.cidade} - ${dataFormatada} - ${visita.horario} </p>
                    </div>
                    <div>${visita.vagas} - ${visita.turma}</div>
                    <div>${visita.responsavel}</div>
                    <p>${visita.observacoes}</p>
                    <button type="button" onclick="deletar('${visita.id}')">Deletar</button>
                </li>  
        `;
    }
}

function cadastrarVisita() {
    var empresa = document.getElementById("empresa").value;
    var cidade = document.getElementById("cidade").value;
    var area = document.getElementById("area").value;
    var turma = document.getElementById("turma").value;
    // var  horario = Stringdocument.getElementById("horario").value;
    var responsavel = document.getElementById("responsavel").value;
    var data = document.getElementById("data").value;
    var vagas = document.getElementById("vagas").value;
    var observacoes = document.getElementById("observacoes").value;

    if (!empresa || !cidade || !area || !turma ||  !responsavel || !data || !vagas) {
        alert("Tem que colocar todos os campos ai!");
        return;
    }

    var novaVisita = {
        empresa: empresa,
        cidade: cidade,
        area: area,
        turma: turma,
        responsavel: responsavel,
        // horario:horario,
        data: data,
        vagas: vagas,
        observacoes: observacoes
    }

    visitas.push(novaVisita)
    id++

    mostrarVisitas()

    document.getElementById("empresa").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("area").value = "";
    document.getElementById("turma").value = "";
    document.getElementById("responsavel").value = "";
    document.getElementById("data").value = "";
    document.getElementById("vagas").value = "";
    document.getElementById("observacoes").value = "";


}


function deletar(idSelecionado) {
    visitasFiltrar = visitas.filter((visita) => visita.id !== idSelecionado);
    visitas = [...visitasFiltrar]

    mostrarVisitas();
}
mostrarVisitas()