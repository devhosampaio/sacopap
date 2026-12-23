const sidebar = document.querySelector("#sidebar");
const header = document.querySelector("#header");
const mainContent = document.querySelector("#main-content");
const paps = [
    {
        id: "PAP-001",
        lote: "Lote 01",
        situacao: "Aguardando Análise",
        equipe: "Equipe 01",
        entidade: "Associação dos Produtores Rurais de Umburana Brava",
        tipologia: "Apicultura",
        municipio: "São Raimundo Nonato",
        territorio: "Serra da Capivara"
    },
    {
        id: "PAP-002",
        lote: "Lote 16",
        situacao: "Em Análise",
        equipe: "Equipe 04",
        entidade: "Associação Quilombola de Acauã",
        tipologia: "Ovinocaprinocultura",
        municipio: "Acauã",
        territorio: "Chapada do Vale do Rio Itaim"
    },
    {
        id: "PAP-003",
        lote: "Lote 11",
        situacao: "Concluído",
        equipe: "Equipe 02",
        entidade: "Associação dos Pequenos Produtores e Apicultores Unidos de Santa Isabel do Piauí",
        tipologia: "Piscicultura",
        municipio: "PIO IX",
        territorio: "Entre Rios"
    }
];
const totalPaps = paps.length;
const aguardandoAnalise = paps.filter(pap => pap.situacao === "Aguardando Análise");
const emAnalise = paps.filter(pap => pap.situacao === "Em Análise");
const comPendencia = paps.filter(pap => pap.situacao === "Com Pendência");
const concluido = paps.filter(pap => pap.situacao === "Concluído");

function renderSidebar() {
    sidebar.innerHTML = `
        <h2>SACOPAP</h2>
        <nav>
            <ul>
                <li><a href="#" class="active">Visão geral</a></li>
                <li><a href="#">Controle</a></li>
                <li><a href="#">Equipes</a></li>
            </ul>
        </nav>
    `;
}

function renderHeader() {
    header.innerHTML = `
        <h1>Sistema de Acompanhamento de PAPs</h1>
    `;
}

function renderMainContent() {
    mainContent.innerHTML = `
        <h2>Visão geral dos PAPs</h2>
        <div class="dashboard-cards">
            <div class="dashboard-card">
                <span>Total de PAPs</span>
                <strong>${totalPaps}</strong>
            </div>
            <div class="dashboard-card">
                <span>Aguardando Análise</span>
                <strong>${aguardandoAnalise.length}</strong>
            </div>
            <div class="dashboard-card">
                <span>Em Análise</span>
                <strong>${emAnalise.length}</strong>
            </div>
            <div class="dashboard-card">
                <span>Com Pendência</span>
                <strong>${comPendencia.length}</strong>
            </div>
            <div class="dashboard-card">
                <span>Concluído</span>
                <strong>${concluido.length}</strong>
            </div>
        </div>
        <div class="table-toolbar">
            <input type="search" placeholder="Buscar por entidade, CNPJ ou ID" id="search-paps">
            <select>
                <option>Situação</option>
                <option>Aguardando Análise</option>
                <option>Em Análise</option>
                <option>Com Pendência</option>
                <option>Concluído</option>
            </select>
            <select>
                <option>Equipe</option>
                <option>Equipe 01 (Rangel)</option>
                <option>Equipe 02 (Wendel)</option>
                <option>Equipe 03 (Eduardo)</option>
                <option>Equipe 04 (Luana)</option>
                <option>Equipe 05 (Fontenele)</option>
            </select>
            <select>
                <option>Lote</option>
                <option>Lote 01</option>
                <option>Lote 02</option>
                <option>Lote 03</option>
                <option>Lote 04</option>
                <option>Lote 05</option>
                <option>Lote 06</option>
                <option>Lote 07</option>
                <option>Lote 08</option>
                <option>Lote 09</option>
                <option>Lote 10</option>
                <option>Lote 11</option>
                <option>Lote 12</option>
                <option>Lote 13</option>
                <option>Lote 14</option>
                <option>Lote 15</option>
                <option>Lote 16</option>
            </select>
        </div>
        <div class="table-container">
            <table class="table-paps">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Lote</th>
                        <th>Situação</th>
                        <th>Equipe</th>
                        <th>Associação</th>
                        <th>Tipologia</th>
                        <th>Município</th>
                        <th>Território</th>
                    </tr>
                </thead>
                <tbody id="pap-table-body">
                </tbody>
            </table>
        </div>
    `;
}

function renderPaps() {
    let rows = "";

    for (let i = 0; i < paps.length; i++) {
        const pap = paps[i];

        rows += `
            <tr>
                <td>${pap.id}</td>
                <td>${pap.lote}</td>
                <td>${pap.situacao}</td>
                <td>${pap.equipe}</td>
                <td>${pap.entidade}</td>
                <td>${pap.tipologia}</td>
                <td>${pap.municipio}</td>
                <td>${pap.territorio}</td>
            </tr>
        `;
    }

    document.querySelector("#pap-table-body").innerHTML = rows;
}

function initApp() {
    renderSidebar();
    renderHeader();
    renderMainContent();
}

initApp();
renderPaps();