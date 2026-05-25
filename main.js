// Array para armazenar as escolhas de culturas do usuário
let cicloCultivo = [];
let saudeSolo = 50; // Começa em um nível neutro (50%)

// Elementos da interface do usuário
const btnPlantar = document.getElementById('btn-plantar');
const btnReset = document.getElementById('btn-reset');
const selectCultura = document.getElementById('cultura');
const barraSaude = document.getElementById('barra-saude');
const msgStatus = document.getElementById('mensagem-status');

// Monitorar clique do botão de plantar
btnPlantar.addEventListener('click', () => {
    if (cicloCultivo.length >= 3) {
        alert('O ciclo de 3 etapas está cheio! Reinicie para tentar outra estratégia.');
        return;
    }

    const culturaSelecionada = selectCultura.value;
    cicloCultivo.push(culturaSelecionada);

    atualizarInterfaceVisual();
    calcularImpactoSolo();
});

// Monitorar clique do botão de reiniciar
btnReset.addEventListener('click', () => {
    cicloCultivo = [];
    saudeSolo = 50;
    
    for (let i = 1; i <= 3; i++) {
        const slot = document.getElementById(`slot${i}`);
        slot.textContent = 'Vazio';
        slot.classList.remove('ocupado');
    }
    
    atualizarBarra();
    msgStatus.textContent = 'Solo neutro. Comece o planejamento de rotação.';
    msgStatus.style.color = '#2e3d30';
});

function atualizarInterfaceVisual() {
    const indexAtual = cicloCultivo.length;
    const slotModificado = document.getElementById(`slot${indexAtual}`);
    const nomePlanta = selectCultura.options[selectCultura.selectedIndex].text.split(' (')[0];
    
    slotModificado.textContent = nomePlanta;
    slotModificado.classList.add('ocupado');
}

function calcularImpactoSolo() {
    // Se o usuário repetir a mesma planta consecutivamente, o solo perde saúde (Monocultura)
    if (cicloCultivo.length > 1 && cicloCultivo[cicloCultivo.length - 1] === cicloCultivo[cicloCultivo.length - 2]) {
        saudeSolo -= 25;
    } else {
        // Alternar plantas diferentes gera ganho ecológico de sustentabilidade
        saudeSolo += 15;
    }

    // Limitar os valores da saúde entre 0% e 100%
    if (saudeSolo > 100) saudeSolo = 100;
    if (saudeSolo < 0) saudeSolo = 0;

    atualizarBarra();
    analisarResultadoFinal();
}

function atualizarBarra() {
    barraSaude.style.width = `${saudeSolo}%`;
}

function analisarResultadoFinal() {
    if (cicloCultivo.length === 3) {
        if (saudeSolo >= 75) {
            msgStatus.textContent = "Excelente! Você realizou uma rotação de culturas sustentável. Solo forte e protegido! 🌱";
            msgStatus.style.color = "#1e5631";
        } else if (saudeSolo >= 50) {
            msgStatus.textContent = "Atenção: Seu manejo foi regular. Evite repetir espécies para alcançar o equilíbrio ideal.";
            msgStatus.style.color = "#d4a373";
        } else {
            msgStatus.textContent = "Alerta de Monocultura! O solo perdeu muitos nutrientes. Alterne leguminosas e gramíneas.";
            msgStatus.style.color = "#8b0000";
        }
    } else {
        msgStatus.textContent = `Etapa ${cicloCultivo.length} concluída. Continue o planejamento do ciclo!`;
        msgStatus.style.color = "#2e3d30";
    }
}
