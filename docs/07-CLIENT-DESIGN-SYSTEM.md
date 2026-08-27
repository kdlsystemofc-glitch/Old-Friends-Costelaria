# 07 — CLIENT DESIGN SYSTEM & BRAND GUARD: Old Friends Costelaria

> **SISTEMA DE DESIGN NORMALIZADO & DIRETRIZES DE BLINDAGEM DE MARCA**  
> **Status:** Ativo / Fase 04 Concluída  
> **Autoridade de Identidade:** docs/02A-CLIENT-BRAND-LOCK.md (Old Friends Costelaria)  
> **Autoridade Estrutural:** docs/03-REFERENCE-CONTRACT.md (Referência Estrutural pxpush)  
> **Regra de Soberania:** A geometria aprovada na Fase 03 permanece 100% intacta; todos os tokens, superfícies, tipografia, microcópias e tratamentos visuais são estritamente governados pela identidade soberana do cliente.

---

## 1. CLASSIFICAÇÃO CENTRALIZADA DE TOKENS DE PRODUÇÃO

Todos os tokens de design do projeto são categorizados sob duas classificações estritas de proveniência:
- **CLIENT-EVIDENCE**: Tokens derivados diretamente de ativos físicos, brasão institucional (`imgi_2`), fotografias reais do espaço (`imgi_81`, `imgi_85`) e pratos da casa.
- **NEUTRAL-UTILITY**: Tokens neutros de suporte de layout, espaçamento, geometria de tela, curvas e timing de animação.
- *Nota de Governança:* NENHUM valor estético exclusivo da referência externa (como azuis digitais, termos de software ou scanlines CRT) foi aceito como identidade.

### Tabela Mestra de Tokens de Produção

| Token CSS | Valor de Produção | Classificação de Origem | Função Semântica no Sistema | Evidência / Justificativa |
| :--- | :--- | :--- | :--- | :--- |
| `--color-bg-base` | `#0d0d0c` | **CLIENT-EVIDENCE** | Fundo mestre da aplicação e do frame hero | Fundo sólido escuro do brasão (`imgi_2`) e toalhas de mesa (`imgi_48`) |
| `--color-surface-card` | `#161412` | **CLIENT-EVIDENCE** | Superfície de cards, widgets e caixas de feed | Madeira escura e sombras quentes do salão (`imgi_81`) |
| `--color-surface-hover` | `#221c18` | **CLIENT-EVIDENCE** | Estado de hover em containers interativos | Madeira de demolição e chapa quente selada (`imgi_33`) |
| `--color-accent-gold` | `#d4b27b` | **CLIENT-EVIDENCE** | Destaques primários, bordas nobres, estrelas e filigranas | Ouro envelhecido das filigranas e contornos do brasão (`imgi_2`) |
| `--color-accent-gold-hover` | `#e2c594` | **CLIENT-EVIDENCE** | Realce de hover para elementos dourados | Iluminação direta sobre filigrana e chapa dourada |
| `--color-text-wheat` | `#f5eedf` | **CLIENT-EVIDENCE** | Títulos de alto contraste, marquee e tipografia nobre | Preenchimento trigo do lettering institucional (`imgi_2`) |
| `--color-text-body` | `#c9bfb1` | **CLIENT-EVIDENCE** | Corpo de texto, parágrafos e microleituras | Legibilidade confortável e tom neutro acolhedor |
| `--color-text-muted` | `#8e8477` | **CLIENT-EVIDENCE** | Legendas secundárias, metadados e separadores | Madeira acinzentada e transição tonal suave |
| `--color-text-subtle` | `#6c6357` | **CLIENT-EVIDENCE** | Rótulos terciários e detalhes capilares | Tom de carvão vegetal brando |
| `--color-accent-terracotta` | `#a34c31` | **CLIENT-EVIDENCE** | Selos de chapa, brasa e destaque de sabor | Tijolo rústico aparente nas paredes do bar (`imgi_81`, `imgi_82`) |
| `--color-accent-pepper` | `#d93829` | **CLIENT-EVIDENCE** | Pontos focais de apetite, badges de destaque e CTA | Pimenta biquinho fresca nos pratos da casa (`imgi_11`, `imgi_48`, `imgi_75`) |
| `--color-border-gold-subtle` | `rgba(212, 178, 123, 0.18)` | **CLIENT-EVIDENCE** | Linhas divisórias, borders de cards e molduras | Traço de filigrana dourada sobre fundo escuro |
| `--color-border-gold-medium` | `rgba(212, 178, 123, 0.35)` | **CLIENT-EVIDENCE** | Bordas ativas e estados de foco | Linha dourada reforçada de destaque |
| `--color-bg-deep` | `#080706` | **NEUTRAL-UTILITY** | Margem externa da janela (canvas do wrapper) | Fundo neutro ultra-escuro para contraste da moldura |
| `--color-overlay-dark` | `rgba(10, 8, 7, 0.82)` | **NEUTRAL-UTILITY** | Máscara de vinheta atmosférica sobre imagens | Controle de legibilidade óptica do hero |
| `--color-hairline` | `rgba(245, 238, 223, 0.45)` | **NEUTRAL-UTILITY** | Linha perimetral nítida da moldura de tela | Precisão geométrica do enquadramento estrutural |
| `--color-status-live` | `#22c55e` | **NEUTRAL-UTILITY** | Indicador pulsante de status de atendimento | Sinalizador universal verde de bar aberto |
| `--color-status-live-glow` | `rgba(34, 197, 94, 0.65)` | **NEUTRAL-UTILITY** | Brilho atmosférico do ponto pulsante | Realce de atenção no CTA do header |
| `--font-sans` | `'Plus Jakarta Sans', sans-serif` | **NEUTRAL-UTILITY** | Família principal para interface, títulos e texto | Sans-serif moderna, geométrica e altamente legível |
| `--font-mono` | `'JetBrains Mono', monospace` | **NEUTRAL-UTILITY** | Família para feeds de terminal, badges e dados | Monospace técnica refinada para precisão tabular |
| `--screen-radius` | `18px` | **NEUTRAL-UTILITY** | Raio de curvatura da moldura do hero | Geometria aprovada na Fase 03 |
| `--card-radius` | `10px` | **NEUTRAL-UTILITY** | Raio de curvatura dos micro-boxes e cards | Escala proporcional de arredondamento |
| `--transition-fast` | `150ms ease` | **NEUTRAL-UTILITY** | Transições de hover em links e botões | Resposta ágil de interação |
| `--transition-base` | `250ms ease` | **NEUTRAL-UTILITY** | Transições de superfície e bordas | Suavidade visual de interface |
| `--transition-smooth` | `400ms cubic-bezier(0.16, 1, 0.3, 1)` | **NEUTRAL-UTILITY** | Transições de escala e parallax | Resposta orgânica com amortecimento |
| `--shadow-frame` | `0 30px 80px rgba(0, 0, 0, 0.98)` | **NEUTRAL-UTILITY** | Sombra perimetral da moldura | Destacamento do hero em relação ao canvas |
| `--shadow-card` | `0 10px 28px rgba(0, 0, 0, 0.85)` | **NEUTRAL-UTILITY** | Sombra dos micro-widgets e cards | Profundidade espacial e camadas |

---

## 2. AUDITORIA DE CONTAMINAÇÃO DE MARCA (BRAND CONTAMINATION AUDIT)

A tabela abaixo documenta formalmente a varredura contra artefatos estéticos da referência externa e as substituições efetuadas:

| Elemento Auditado | Estado na Referência / Risco Identificado | Resolução Aplicada (Brand Guard) | Status |
| :--- | :--- | :--- | :--- |
| **Microcópia de Cabeçalho Técnico** | `V.02 ----------- BEM-VINDO ----------- //` (Sintaxe de software SaaS) | Substituído por metadados autênticos de boteco: `EST. 2014 • BOTECO & RESTAURANTE TRADICIONAL • DIADEMA-SP` | **NORMALIZADO & PURGADO** |
| **Linhas CRT Scanlines** | Gradiente linear repetitivo simulando monitor de computador antigo | Removido o efeito de scanline sintético; substituído por vinheta radial quente e textura de profundidade nobre | **NORMALIZADO & PURGADO** |
| **Lettering do Logo** | Estilo minúsculo puramente tecnológico (`oldfriends`) | Ajustado com hierarquia de peso e equilíbrio: `OLD FRIENDS` acompanhado de `COSTELARIA & BAR`, honrando o brasão | **NORMALIZADO & PURGADO** |
| **Micro-Feed de Dados** | Códigos de departamento e logs de sistema | Rótulos gastronômicos reais: `Chapa de ferro fundido`, `Torresmo pururuca`, `Cerveja gelada 600ml` | **NORMALIZADO & PURGADO** |
| **Paleta de Acentos** | Risco de introdução de azul cobalto ou cinzas frios | Paleta 100% travada em Ouro Antigo (`#D4B27B`), Trigo (`#F5E6CC`), Terracota (`#A34C31`) e Pimenta (`#D93829`) | **BLINDADO 100%** |
| **Geometria Estrutural** | Enquadramento de tela, marquee monumental e split footer | Preservados exatamente com proporções e posições aprovadas pelo humano na Fase 03 | **PRESERVADO 100%** |

---

## 3. SISTEMA TIPOGRÁFICO & HIERARQUIA

### A. Títulos Display & Marquee
- **Família:** `Plus Jakarta Sans` (com suporte a serif clássica no brasão).
- **Pesos:** 800 (ExtraBold) para Marquee Monumental, 700 (Bold) para títulos de seções.
- **Lettering do Marquee:** `Costelaria • Chapa & Brasa • Old Friends • Diadema`.
- **Comportamento:** Altura de 165px no desktop, tamanho de fonte `6.8rem` (`108px`), tracking `-0.03em`, cor trigo (`#F5EEDF`).

### B. Interface & Navegação (UI & Header)
- **Família:** `Plus Jakarta Sans`.
- **Pesos:** 500 (Medium) e 600 (SemiBold).
- **Escala:** `0.90rem` (`14.4px`), tracking `-0.01em`.
- **Cores:** Trigo (`#F5EEDF`) em repouso, Ouro (`#D4B27B`) no hover com transição de 200ms.

### C. Metadados, Badges & Micro-Widgets
- **Família:** `JetBrains Mono`.
- **Pesos:** 500 (Medium) e 700 (Bold).
- **Escala:** `0.65rem` a `0.74rem` (`10.4px` a `11.8px`), tracking `0.05em` a `0.12em`.
- **Cores:** Dourado e Trigo sobre fundo semi-transparente escuro com borda capilar.

---

## 4. SISTEMA DE SUPERFÍCIES, BORDAS & PROFUNDIDADE

1. **Canvas Mestre (`--color-bg-deep: #080706`):**  
   Cria o enquadramento periférico externo de 12px ao redor da moldura.
2. **Moldura Hero (`crt-screen-frame` / `#0d0d0c`):**  
   Borda perimetral de 1px em `rgba(245, 238, 223, 0.45)`, raio de 18px e sombra difusa `0 30px 80px rgba(0, 0, 0, 0.98)`.
3. **Plano de Imagem Parallax:**  
   Fotografia real da costela e chapa (`hero-bg-costela.jpg`), sob vinheta radial dupla para contraste e legibilidade imediata dos textos superiores e inferiores.
4. **Linhas Capilares & Separadores:**  
   Divisores de 1px com transparência dourada (`rgba(212, 178, 123, 0.25)`), garantindo distinção nítida entre o header, o marquee e o rodapé da moldura.

---

## 5. COMPONENTES INTERATIVOS & ESTADOS

### A. Botão de Reserva no Header (`nav-cta-item`)
- **Estado Normal:** Fundo neutro translúcido, texto trigo, ponto verde pulsante (`#22C55E`) indicando atendimento ao vivo.
- **Estado Hover:** Opacidade `0.85`, elevação sutil do brilho e transição de cor para ouro envelhecido.

### B. Micro-Widget de Feed Gastronômico (`bottom-left-screen-box`)
- **Dimensões:** 190px x 115px.
- **Composição:** Fundo escuro em `rgba(0, 0, 0, 0.75)` com `backdrop-filter: blur(8px)`, borda capilar e itens com pontos indicadores circulares dourados.
- **Legenda:** Texto em caixa alta `ROLE PARA EXPLORAR O SALÃO` em monospace dourado/cinza.

### C. Bloco Institucional de Tradição (`bottom-right-tech-block`)
- **Composição:** Cabeçalho de tradição, título em caixa alta de acolhimento boêmio, separador de traço e corpo de texto com endereço em Diadema e tag `ABERTO HOJE`.

---

## 6. ESPECIFICAÇÃO DE MOVIMENTO & MICRO-INTERAÇÕES

- **Parallax Mousemove do Hero:** Deslocamento fluido interpolado via Lerp (`0.08`) no eixo X e Y (amplitude máxima de `18px` / `14px`), desacoplado com `prefers-reduced-motion`.
- **Marquee Contínuo:** Rotação horizontal infinita em 28s por ciclo (`linear`). Ao passar o cursor (`:hover`), a animação é pausada para permitir leitura confortável.
- **Indicador Pulsante:** Animação cíclica em 2.0s de escala (`1.0` para `1.35`) e opacidade no ponto de status verde.
- **Acessibilidade:** Suporte integral à diretiva `prefers-reduced-motion: reduce` anulando todas as transições automáticas.

---

## 7. MATRIZ DE ESCALABILIDADE RESPONSIVA

- **Desktop (>= 1024px):** Layout hero completo de altura total (`calc(100vh - 24px)`), marquee em 165px de altura com fonte de `6.8rem`, rodapé bipartido amplo.
- **Tablet Paisagem (769px a 1023px):** Ajuste de padding, marquee reduzido para 120px (`5.5rem`), rodapé com largura máxima de 440px no bloco de texto.
- **Tablet Retrato (481px a 768px):** Header compacto com navegação simplificada, marquee em 85px (`3.6rem`), rodapé empilhado verticalmente.
- **Mobile Pequeno (<= 480px / 390px):** Moldura de 14px de raio, header com 44px de altura, logo e CTA otimizados para touch, marquee em 68px (`2.6rem`), micro-widget compacto e tipografia perfeitamente legível.

---
