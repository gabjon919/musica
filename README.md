# 🎼 Maestro - Jogo Musical Interativo

Um jogo web educativo e interativo que permite criar composições musicais através de cartas com partituras reais. Ideal para entusiastas musicais de todos os níveis!

## 🎯 Características

### ✨ Funcionalidades Principais
- **18 Cartas Musicais** com partituras reais em pentagrama
- **Drag & Drop Intuitivo** compatível com mouse e touch (mobile)
- **Áudio Real** usando Web Audio API com frequências exatas
- **Exportação de Áudio** em formato WAV
- **Geração de PDF** da partitura criada
- **Interface Elegante** com design sofisticado
- **Totalmente Responsivo** (mobile, tablet, desktop)

### 🎵 Detalhes Musicais
- Todas as notas em **Dó maior** (C Major)
- Clave de sol em todas as partituras
- 4 notas por carta
- Frequências precisas de cada nota
- Harmonização entre cartas

### 🎨 Design
- Paleta elegante: dourado (#d4af37), cinza escuro (#1a1a2e)
- Tipografia: Playfair Display (títulos) + Inter (corpo)
- Animações suaves e feedback visual
- Sombras e efeitos de profundidade

## 🚀 Como Usar

### Instalação
1. Clone ou baixe esta pasta `public`
2. Abra o arquivo `index.html` em qualquer navegador moderno
3. Pronto! O jogo está funcionando

```bash
# Ou sirva com um servidor local (opcional)
cd public
python3 -m http.server 8000
# Acesse: http://localhost:8000
```

### Jogando
1. **Arrastar Cartas**: Clique e arraste cartas do baralho para a "Linha da Música"
2. **Ouvir Trechos**: Clique no botão "Ouvir" de cada carta
3. **Tocar Música**: Clique em "Tocar Música Completa" para ouvir sua composição
4. **Remover Cartas**: Use o botão "Remover" nas cartas da linha
5. **Exportar**: Baixe o áudio (WAV) ou a partitura (PDF)

## 📂 Estrutura de Arquivos

```
public/
├── index.html       # Estrutura HTML principal
├── style.css        # Estilos e responsividade
└── script.js        # Lógica do jogo e áudio
```

## 🔧 Tecnologias

- **HTML5** - Estrutura semântica
- **CSS3** - Animações e responsividade
- **JavaScript Puro** - Sem frameworks
- **Web Audio API** - Síntese de áudio
- **SVG** - Renderização de partituras
- **jsPDF** - Geração de PDFs (via CDN)

## 🎼 Notas Musicais Disponíveis

| Nota | Frequência (Hz) |
|------|-----------------|
| C4   | 261.63         |
| D4   | 293.66         |
| E4   | 329.63         |
| F4   | 349.23         |
| G4   | 392.00         |
| A4   | 440.00         |
| B4   | 493.88         |
| C5   | 523.25         |
| D5   | 587.33         |
| E5   | 659.25         |
| F5   | 698.46         |
| G5   | 783.99         |

## 📱 Compatibilidade

### Navegadores Suportados
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Opera 67+

### Dispositivos
- ✅ Desktop (Windows, Mac, Linux)
- ✅ Tablets (iPad, Android)
- ✅ Smartphones (iOS, Android)

## 🎯 Recursos Interativos

### Drag and Drop
- Suporta `dragstart`, `dragover`, `drop`, `dragend`
- Eventos de toque para mobile (`pointerdown`)
- Feedback visual durante o arraste

### Áudio
- Geração em tempo real com Web Audio API
- Envelope ADSR simplificado para som natural
- Renderização offline para exportação WAV

### PDF
- Partitura completa com todas as notas
- Pentagrama profissional
- Metadados (data de criação, total de notas)

## 💡 Dicas de Uso

1. **Experimente Combinações**: Todas as cartas são harmônicas entre si
2. **Ouça Antes de Adicionar**: Use o botão "Ouvir" em cada carta
3. **Organize Sua Melodia**: Reordene as cartas arrastando-as na linha
4. **Compartilhe**: Baixe o PDF e compartilhe suas criações

## 🔍 Detalhes Técnicos

### Web Audio API
```javascript
// Exemplo de síntese de uma nota
const oscillator = audioContext.createOscillator();
oscillator.type = 'sine';
oscillator.frequency.setValueAtTime(440, when); // A4
const gainNode = audioContext.createGain();
oscillator.connect(gainNode);
gainNode.connect(audioContext.destination);
oscillator.start(when);
```

### SVG Partitura
- Pentagrama com 5 linhas
- Clave de sol (caractere Unicode: 𝄞)
- Notas posicionadas matematicamente
- Linhas auxiliares para notas fora do pentagrama

## 🎓 Valor Educacional

- **Introdução à Teoria Musical**: Visualização de notas reais
- **Composição Intuitiva**: Criar música sem conhecimento prévio
- **Reconhecimento de Padrões**: Entender estruturas melódicas
- **Experimentação**: Testar diferentes combinações

## 🌟 Destaques

- ✨ **Zero Dependências** (exceto jsPDF via CDN)
- 🚀 **Leve e Rápido** (~15KB total)
- 📱 **Mobile-First** com suporte completo a toque
- 🎨 **Design Profissional** e elegante
- 🔊 **Áudio de Qualidade** com Web Audio API

## 📝 Licença

Projeto de código aberto - livre para uso e modificação.

## 🙏 Créditos

Desenvolvido com paixão para democratizar a criação musical!

---

**Maestro** - Onde a criatividade encontra a música 🎵
