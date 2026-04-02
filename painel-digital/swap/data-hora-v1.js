const app = () =>{
// Criando os elementos via JavaScript para manter o codigo funcional
const containerData = document.createElement('div');
const containerHora = document.createElement('div');
const containerDiaSemana = document.createElement('div');


function criarElementos(){
// Adc ao corpo da pagina
document.body.appendChild(containerData);
document.body.appendChild(containerHora);
document.body.appendChild(containerDiaSemana);
}

criarElementos()

function atualizarRelogio() {
    const agora = new Date();

    // Atualiza apenas o conteúdo de cada container
    containerData.textContent = agora.toLocaleDateString();
    containerHora.textContent = agora.toLocaleTimeString();
    containerDiaSemana.textContent = agora.toLocaleString('pt-br', {weekday: 'long'});
};

atualizarRelogio()

function aplicarEstilos() {
    document.body.style.display = 'flex';
    document.body.style.flexDirection = 'column';
    document.body.style.alignItems = 'center';
    document.body.style.justifyContent = 'center';
    document.body.style.height = '100vh';
    document.body.style.margin = '0';

    document.body.style.fontSize = '80px';
    document.body.style.color = 'red';
    document.body.style.fontFamily = 'sans-serif';
};

aplicarEstilos()
setInterval(atualizarRelogio, 1000)
}

app();

         

