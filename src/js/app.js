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
    `;
}

function initApp() {
    renderSidebar();
    renderHeader();
    renderMainContent();
}

initApp();