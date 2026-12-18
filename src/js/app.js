const sidebar = document.querySelector("#sidebar");
const header = document.querySelector("#header");
const mainContent = document.querySelector("#main-content");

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
                <strong>216</strong>
            </div>
            <div class="dashboard-card">
                <span>Aguardando Análise</span>
                <strong>...</strong>
            </div>
            <div class="dashboard-card">
                <span>Em Análise</span>
                <strong>...</strong>
            </div>
            <div class="dashboard-card">
                <span>Com Pendências</span>
                <strong>...</strong>
            </div>
            <div class="dashboard-card">
                <span>Concluídos</span>
                <strong>...</strong>
            </div>
        </div>
        <div class="table-toolbar">
            <input type="search" placeholder="Buscar por entidade, CNPJ ou ID" id="search-paps">
            <select>
                <option>Situação</option>
                <option>Aguardando Análise</option>
                <option>Em Análise</option>
                <option>Com Pendências</option>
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
    `;
}

function initApp() {
    renderSidebar();
    renderHeader();
    renderMainContent();
}

initApp();