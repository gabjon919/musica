// ==========================================
// DADOS MUSICAIS
// ==========================================

// Frequências das notas musicais (Hz)
const noteFrequencies = {
    'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23,
    'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
    'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99
};

// Posições das notas no pentagrama (coordenadas Y)
const notePositions = {
    'G5': 10, 'F5': 20, 'E5': 30, 'D5': 40, 'C5': 50,
    'B4': 60, 'A4': 70, 'G4': 80, 'F4': 90, 'E4': 100, 'D4': 110, 'C4': 120
};

// 18 cartas com sequências de 4 notas cada
const cardData = [
    ['C4', 'D4', 'E4', 'F4'],
    ['G4', 'A4', 'B4', 'C5'],
    ['C5', 'B4', 'A4', 'G4'],
    ['E4', 'G4', 'C5', 'E5'],
    ['F4', 'A4', 'C5', 'F5'],
    ['G4', 'B4', 'D5', 'G5'],
    ['C4', 'E4', 'G4', 'C5'],
    ['D4', 'F4', 'A4', 'D5'],
    ['E4', 'E4', 'F4', 'G4'],
    ['A4', 'G4', 'F4', 'E4'],
    ['C5', 'C5', 'D5', 'E5'],
    ['G4', 'F4', 'E4', 'D4'],
    ['B4', 'A4', 'G4', 'F4'],
    ['D5', 'C5', 'B4', 'A4'],
    ['E5', 'D5', 'C5', 'B4'],
    ['F4', 'G4', 'A4', 'B4'],
    ['C4', 'C4', 'G4', 'G4'],
    ['A4', 'A4', 'G4', 'F4']
];

// ==========================================
// ESTADO GLOBAL
// ==========================================
let audioContext = null;
let musicLineCards = [];
let draggedCard = null;

// ==========================================
// INICIALIZAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initializeAudioContext();
    renderDeck();
    setupEventListeners();
});

function initializeAudioContext() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
        console.error('Web Audio API não suportada:', e);
    }
}

// ==========================================
// RENDERIZAÇÃO DO BARALHO
// ==========================================
function renderDeck() {
    const deckContainer = document.getElementById('deckContainer');
    deckContainer.innerHTML = '';
    
    cardData.forEach((notes, index) => {
        const card = createCard(notes, index + 1);
        deckContainer.appendChild(card);
    });
}

function createCard(notes, cardNumber) {
    const card = document.createElement('div');
    card.className = 'card';
    card.draggable = true;
    card.dataset.cardId = `card-${cardNumber}`;
    card.dataset.notes = JSON.stringify(notes);
    card.dataset.testid = `card-${cardNumber}`;
    
    // Número da carta
    const numberBadge = document.createElement('div');
    numberBadge.className = 'card-number';
    numberBadge.textContent = cardNumber;
    card.appendChild(numberBadge);
    
    // SVG da partitura
    const svg = createStaffSVG(notes);
    card.appendChild(svg);
    
    // Botão ouvir
    const button = document.createElement('button');
    button.className = 'card-button';
    button.textContent = '🎵 Ouvir';
    button.dataset.testid = `play-card-${cardNumber}`;
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        playNotes(notes);
    });
    card.appendChild(button);
    
    // Eventos de drag
    setupDragEvents(card);
    
    return card;
}

// ==========================================
// CRIAÇÃO DO PENTAGRAMA (SVG)
// ==========================================
function createStaffSVG(notes) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'card-staff');
    svg.setAttribute('viewBox', '0 0 200 140');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    
    // Linhas do pentagrama
    for (let i = 0; i < 5; i++) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        const y = 50 + (i * 10);
        line.setAttribute('x1', '10');
        line.setAttribute('y1', y);
        line.setAttribute('x2', '190');
        line.setAttribute('y2', y);
        line.setAttribute('stroke', '#1a1a2e');
        line.setAttribute('stroke-width', '1');
        svg.appendChild(line);
    }
    
    // Clave de Sol
    const clef = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    clef.setAttribute('x', '15');
    clef.setAttribute('y', '75');
    clef.setAttribute('font-size', '48');
    clef.setAttribute('fill', '#1a1a2e');
    clef.textContent = '𝄞';
    svg.appendChild(clef);
    
    // Notas musicais
    const noteSpacing = 35;
    const startX = 65;
    
    notes.forEach((note, index) => {
        const x = startX + (index * noteSpacing);
        const y = notePositions[note];
        
        // Cabeça da nota (círculo preenchido)
        const noteHead = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        noteHead.setAttribute('cx', x);
        noteHead.setAttribute('cy', y);
        noteHead.setAttribute('rx', '5');
        noteHead.setAttribute('ry', '4');
        noteHead.setAttribute('fill', '#1a1a2e');
        svg.appendChild(noteHead);
        
        // Haste da nota
        const stem = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        stem.setAttribute('x1', x + 4.5);
        stem.setAttribute('y1', y);
        stem.setAttribute('x2', x + 4.5);
        stem.setAttribute('y2', y - 25);
        stem.setAttribute('stroke', '#1a1a2e');
        stem.setAttribute('stroke-width', '1.5');
        svg.appendChild(stem);
        
        // Linhas auxiliares (para notas fora do pentagrama)
        if (y < 50 || y > 90) {
            const ledgerLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            const ledgerY = Math.round(y / 10) * 10;
            ledgerLine.setAttribute('x1', x - 8);
            ledgerLine.setAttribute('y1', ledgerY);
            ledgerLine.setAttribute('x2', x + 8);
            ledgerLine.setAttribute('y2', ledgerY);
            ledgerLine.setAttribute('stroke', '#1a1a2e');
            ledgerLine.setAttribute('stroke-width', '1');
            svg.appendChild(ledgerLine);
        }
    });
    
    return svg;
}

// ==========================================
// DRAG AND DROP
// ==========================================
function setupDragEvents(card) {
    // Mouse/Touch events usando PointerEvents (compatível com ambos)
    card.addEventListener('pointerdown', handlePointerDown);
    card.addEventListener('dragstart', handleDragStart);
    card.addEventListener('dragend', handleDragEnd);
}

function handlePointerDown(e) {
    this.style.cursor = 'grabbing';
}

function handleDragStart(e) {
    draggedCard = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', this.innerHTML);
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    this.style.cursor = 'grab';
    draggedCard = null;
}

function setupEventListeners() {
    const musicLine = document.getElementById('musicLine');
    
    // Eventos da linha da música
    musicLine.addEventListener('dragover', handleDragOver);
    musicLine.addEventListener('drop', handleDrop);
    musicLine.addEventListener('dragleave', handleDragLeave);
    
    // Botões
    document.getElementById('playAllBtn').addEventListener('click', playAllMusic);
    document.getElementById('clearAllBtn').addEventListener('click', clearMusicLine);
    document.getElementById('downloadAudioBtn').addEventListener('click', downloadAudio);
    document.getElementById('downloadPdfBtn').addEventListener('click', downloadPDF);
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    this.style.borderColor = '#d4af37';
    this.style.background = 'rgba(212, 175, 55, 0.1)';
}

function handleDragLeave(e) {
    if (e.target === this) {
        this.style.borderColor = 'rgba(212, 175, 55, 0.3)';
        this.style.background = 'rgba(244, 244, 249, 0.5)';
    }
}

function handleDrop(e) {
    e.preventDefault();
    this.style.borderColor = 'rgba(212, 175, 55, 0.3)';
    this.style.background = 'rgba(244, 244, 249, 0.5)';
    
    if (!draggedCard) return;
    
    // Clonar a carta
    const clonedCard = draggedCard.cloneNode(true);
    clonedCard.classList.add('in-music-line');
    
    // Reconfigurar eventos
    setupDragEvents(clonedCard);
    const button = clonedCard.querySelector('.card-button');
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const notes = JSON.parse(clonedCard.dataset.notes);
        playNotes(notes);
    });
    
    // Adicionar botão de remover
    const removeBtn = document.createElement('button');
    removeBtn.className = 'card-button';
    removeBtn.textContent = '✕ Remover';
    removeBtn.style.background = '#e74c3c';
    removeBtn.style.marginTop = '0.5rem';
    removeBtn.dataset.testid = 'remove-card-btn';
    removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeCardFromMusicLine(clonedCard);
    });
    clonedCard.appendChild(removeBtn);
    
    // Adicionar à linha
    const emptyMsg = this.querySelector('.empty-message');
    if (emptyMsg) {
        emptyMsg.remove();
    }
    
    this.appendChild(clonedCard);
    musicLineCards.push(clonedCard);
    
    updateButtonStates();
}

function removeCardFromMusicLine(card) {
    card.remove();
    musicLineCards = musicLineCards.filter(c => c !== card);
    
    // Mostrar mensagem se vazio
    const musicLine = document.getElementById('musicLine');
    if (musicLineCards.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.className = 'empty-message';
        emptyMsg.dataset.testid = 'empty-message';
        emptyMsg.textContent = 'Arraste as cartas aqui para criar sua música';
        musicLine.appendChild(emptyMsg);
    }
    
    updateButtonStates();
}

function clearMusicLine() {
    musicLineCards = [];
    const musicLine = document.getElementById('musicLine');
    musicLine.innerHTML = '<div class="empty-message" data-testid="empty-message">Arraste as cartas aqui para criar sua música</div>';
    updateButtonStates();
}

function updateButtonStates() {
    const hasCards = musicLineCards.length > 0;
    document.getElementById('playAllBtn').disabled = !hasCards;
    document.getElementById('clearAllBtn').disabled = !hasCards;
    document.getElementById('downloadAudioBtn').disabled = !hasCards;
    document.getElementById('downloadPdfBtn').disabled = !hasCards;
}

// ==========================================
// ÁUDIO (Web Audio API)
// ==========================================
function playNotes(notes, startTime = 0) {
    if (!audioContext) {
        initializeAudioContext();
    }
    
    // Retomar contexto se suspenso
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
    
    const currentTime = audioContext.currentTime + startTime;
    const noteDuration = 0.5; // 500ms por nota
    
    notes.forEach((note, index) => {
        const frequency = noteFrequencies[note];
        const when = currentTime + (index * noteDuration);
        
        // Oscilador
        const oscillator = audioContext.createOscillator();
        oscillator.type = 'sine'; // Som mais suave
        oscillator.frequency.setValueAtTime(frequency, when);
        
        // Envelope (ADSR simplificado)
        const gainNode = audioContext.createGain();
        gainNode.gain.setValueAtTime(0, when);
        gainNode.gain.linearRampToValueAtTime(0.3, when + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, when + noteDuration);
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.start(when);
        oscillator.stop(when + noteDuration);
    });
    
    return notes.length * noteDuration;
}

function playAllMusic() {
    if (musicLineCards.length === 0) return;
    
    let currentTime = 0;
    musicLineCards.forEach(card => {
        const notes = JSON.parse(card.dataset.notes);
        const duration = playNotes(notes, currentTime);
        currentTime += duration;
    });
}

// ==========================================
// DOWNLOAD DE ÁUDIO (WAV)
// ==========================================
async function downloadAudio() {
    if (musicLineCards.length === 0) return;
    
    // Calcular duração total
    const noteDuration = 0.5;
    const totalNotes = musicLineCards.length * 4;
    const totalDuration = totalNotes * noteDuration;
    
    // Criar contexto offline
    const offlineContext = new OfflineAudioContext(2, totalDuration * 44100, 44100);
    
    let currentTime = 0;
    musicLineCards.forEach(card => {
        const notes = JSON.parse(card.dataset.notes);
        
        notes.forEach((note, index) => {
            const frequency = noteFrequencies[note];
            const when = currentTime + (index * noteDuration);
            
            const oscillator = offlineContext.createOscillator();
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(frequency, when);
            
            const gainNode = offlineContext.createGain();
            gainNode.gain.setValueAtTime(0, when);
            gainNode.gain.linearRampToValueAtTime(0.3, when + 0.05);
            gainNode.gain.exponentialRampToValueAtTime(0.01, when + noteDuration);
            
            oscillator.connect(gainNode);
            gainNode.connect(offlineContext.destination);
            
            oscillator.start(when);
            oscillator.stop(when + noteDuration);
        });
        
        currentTime += notes.length * noteDuration;
    });
    
    // Renderizar áudio
    const renderedBuffer = await offlineContext.startRendering();
    
    // Converter para WAV
    const wav = audioBufferToWav(renderedBuffer);
    const blob = new Blob([wav], { type: 'audio/wav' });
    
    // Download
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `minha-musica-${Date.now()}.wav`;
    a.click();
    URL.revokeObjectURL(url);
}

// Converter AudioBuffer para WAV
function audioBufferToWav(buffer) {
    const length = buffer.length * buffer.numberOfChannels * 2;
    const arrayBuffer = new ArrayBuffer(44 + length);
    const view = new DataView(arrayBuffer);
    const channels = [];
    let offset = 0;
    let pos = 0;
    
    // Header WAV
    setUint32(0x46464952); // "RIFF"
    setUint32(36 + length); // file length
    setUint32(0x45564157); // "WAVE"
    setUint32(0x20746d66); // "fmt " chunk
    setUint32(16); // length = 16
    setUint16(1); // PCM (uncompressed)
    setUint16(buffer.numberOfChannels);
    setUint32(buffer.sampleRate);
    setUint32(buffer.sampleRate * 2 * buffer.numberOfChannels); // avg. bytes/sec
    setUint16(buffer.numberOfChannels * 2); // block-align
    setUint16(16); // 16-bit
    setUint32(0x61746164); // "data" - chunk
    setUint32(length); // chunk length
    
    // Dados de áudio
    for (let i = 0; i < buffer.numberOfChannels; i++) {
        channels.push(buffer.getChannelData(i));
    }
    
    while (pos < buffer.length) {
        for (let i = 0; i < buffer.numberOfChannels; i++) {
            let sample = Math.max(-1, Math.min(1, channels[i][pos]));
            sample = sample < 0 ? sample * 0x8000 : sample * 0x7FFF;
            view.setInt16(44 + offset, sample, true);
            offset += 2;
        }
        pos++;
    }
    
    function setUint16(data) {
        view.setUint16(pos, data, true);
        pos += 2;
    }
    
    function setUint32(data) {
        view.setUint32(pos, data, true);
        pos += 4;
    }
    
    return arrayBuffer;
}

// ==========================================
// DOWNLOAD DE PDF
// ==========================================
function downloadPDF() {
    if (musicLineCards.length === 0) return;
    
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();
    
    // Título
    pdf.setFontSize(24);
    pdf.text('Minha Composição Musical', 105, 20, { align: 'center' });
    
    pdf.setFontSize(12);
    pdf.text(`Criada em: ${new Date().toLocaleDateString('pt-BR')}`, 105, 30, { align: 'center' });
    
    // Partitura
    let yPosition = 50;
    
    // Desenhar pentagrama completo
    for (let i = 0; i < 5; i++) {
        const y = yPosition + (i * 5);
        pdf.line(20, y, 190, y);
    }
    
    // Clave de Sol
    pdf.setFontSize(36);
    pdf.text('𝄞', 25, yPosition + 18);
    
    // Notas
    const allNotes = musicLineCards.flatMap(card => JSON.parse(card.dataset.notes));
    const noteSpacing = 8;
    let xPosition = 50;
    
    allNotes.forEach((note, index) => {
        if (xPosition > 180) {
            yPosition += 40;
            xPosition = 50;
            
            // Novo pentagrama
            for (let i = 0; i < 5; i++) {
                const y = yPosition + (i * 5);
                pdf.line(20, y, 190, y);
            }
        }
        
        // Calcular posição Y da nota
        const noteY = yPosition + ((notePositions[note] - 50) / 10 * 5);
        
        // Desenhar nota (círculo preenchido)
        pdf.circle(xPosition, noteY, 1.5, 'F');
        
        // Haste
        pdf.line(xPosition + 1.3, noteY, xPosition + 1.3, noteY - 10);
        
        xPosition += noteSpacing;
    });
    
    // Informações adicionais
    pdf.setFontSize(10);
    pdf.text(`Total de notas: ${allNotes.length}`, 20, 280);
    pdf.text('Criado com Maestro - Jogo Musical Interativo', 105, 290, { align: 'center' });
    
    // Download
    pdf.save(`partitura-${Date.now()}.pdf`);
}

// ==========================================
// INICIALIZAR ESTADOS DOS BOTÕES
// ==========================================
updateButtonStates();
