# 03 — REFERENCE CONTRACT: Old Friends Costelaria

> **CONTRATO ESTRUTURAL DE COMPATIBILIDADE E GRAMATICA VISUAL**
> Referencia Tecnica de Arquitetura: https://pxpush.com/ (pxpush)
> Soberania de Marca: docs/02A-CLIENT-BRAND-LOCK.md (Old Friends Costelaria)
> Regra Fundamental: A referencia governa exclusivamente arquitetura, geometria, ritmo de viewport, grid e gramatica de movimento. A identidade visual, paleta de cores, tipografia, fotografia e conteudo pertencem 100% ao cliente.

---

# A. STRUCTURE CONTRACT

## 1. Silhueta Global e Ordem das Cenas
A pagina adota uma estrutura vertical de alta densidade e impacto visual continuo, dividida em 6 cenas estruturais bem delimitadas por divisores de filigrana e marcadores de transicao:

- **Cena 01 — Hero Viewport Enquadrado**: Moldura com cantos arredondados e atmosfera dark acolhedora; barra de navegacao superior com status de atendimento ao vivo; fita continua em marquee infinito com tipografia display monumental; palco central com destaque gastronomico fumegante (imgi_33); rodape do viewport dividido entre selo de horario/status operacional e declaracao institucional de tradicao.
- **Cena 02 — Transicao de Capitulo e Destaques da Brasa**: Marcador numerico com vetor direcional (• ->); grade em bento grid com os carros-chefe de costela e cortes nobres (imgi_48, imgi_75).
- **Cena 03 — Menu Interativo e Revelador Visual em Lista**: Lista numerada (N°001 a N°005) com titulos em grande escala a esquerda e container de visualizacao dinamica a direita que troca fotos dos pratos em tempo real conforme o item selecionado ou hover (imgi_11, imgi_41, imgi_44, imgi_81, imgi_82).
- **Cena 04 — Combos, Experiencias e Confraternizacoes**: Cards estruturados em linhas capilares com contraste nitido, detalhando opcoes de happy hour, baldes de cerveja e pacotes para aniversarios e eventos (imgi_65, imgi_86), com checklist de itens e CTA de reserva via WhatsApp.
- **Cena 05 — Prova Social e Autoridade Local**: Bloco editorial com a pontuacao verificada do Google Maps (4,3 estrelas em 631 avaliacoes) e depoimentos reais destacados sobre o atendimento e o ambiente boemio.
- **Cena 06 — Rodape Monumental e Metadados Operacionais**: Logotipo OLD FRIENDS em escala monumental ocupando a largura total como marca d agua; tabela de navegacao em colunas com divisores finos, endereco fisico completo em Diadema, horarios e canais de contato com setas diagonais.

## 2. Geometria do Hero e Navegacao
- **Header Superior Fixo/Sticky**: Altura de 64px, padding horizontal de 32px; logotipo institucional (imgi_2) a esquerda (38px); links centrais de ancora (Cardapio, Especialidades, Ambiente, Localizacao); botao CTA direito (Reservar Mesa) acompanhado de ponto indicador verde pulsante (🟢 Aberto Hoje).
- **Faixa Marquee Continua**: Posicionada logo abaixo do header, delimitada por bordas superior e inferior em linha capilar (1px solid rgba(212, 178, 123, 0.18)), com altura de 110px a 140px no desktop e tipografia vazada/solida em loop continuo.
- **Palco Central Flutuante**: Espaco vertical generoso onde a imagem gastronomica principal se destaca sobre fundo escuro enriquecido com vinheta e textura sutil de brasa/madeira.

## 3. Dispositivos Estruturais Assinatura (Signature Structural Devices)
1. **Marquee Ticker Continuo de Dupla Linha**: Faixa de texto horizontal infinita em caixa alta com separadores geometricos circulares (•), transmitindo dinamismo e autoridade imediata.
2. **Moldura Enquadrada de Viewport (Atmospheric Bezel)**: Enquadramento elegante com cantos arredondados (border-radius: 16px) e sombra interna suave que confere profundidade ao conteudo sem recorrer a artefatos tecnologicos anacronicos.
3. **Metadados Editoriais Divididos (Split Operational Meta)**: Canto inferior esquerdo com status operacional compacto e canto inferior direito com declaracao de posicionamento em tipografia limpa e espacada.
4. **Marcadores de Capitulo Minimalistas (• ->)**: Indicadores compactos que sinalizam a transicao entre secoes, mantendo o usuario orientado no fluxo da pagina.
5. **Lista Interativa de Destaques com Revelador de Imagem**: Linhas horizontais separadas por bordas sutis; ao passar o cursor ou clicar em um item, o container lateral exibe a fotografia em alta definicao do prato correspondente com transicao suave.
6. **Cards Tabulares com Linhas Capilares**: Estrutura retangular limpa com separadores finos de 1px, tipografia estruturada e botao de acao direta na base com icone de seta diagonal.
7. **Marca Tipografica Monumental no Rodape**: Logotipo em proporcao extrema no final da pagina, ancorando o encerramento visual com presenca marcante.

## 4. Regras de Preservacao e Adaptacao
- **MUST PRESERVE (Obrigatorio Preservar)**: O ritmo vertical imersivo da referencia, a navegacao sticky com status ao vivo, a faixa continua de marquee com divisores horizontais, o padrao de lista numerada com troca dinamica de imagens, os cards tabulares de pacotes e o rodape com tipografia em grande escala.
- **MAY ADAPT (Permitido Adaptar)**: O enquadramento com curvatura (substituir o conceito de monitor CRT da referencia por uma moldura rustica e acolhedora de boteco contemporaneo); o badge tecnologico (substituir o anel metalico 3D pela chapa de ferro fundido fumegante real); as tabelas de planos de agencia (adaptar para combos de porcoes, happy hour e pacotes de aniversario).
- **MUST NOT COPY (Proibido Copiar)**: O fundo azul eletrico (#0000FF), elementos 3D de ficcao cientifica (disquetes, cilindros cromados), estetica de agencia digital ou textos de planos em dolar/mes.

---

# B. CLIENT MAPPING CONTRACT

| Funcao Estrutural da Referencia | Conteudo Real Verificado do Cliente | Ativo Real Vinculado | Estrategia de Adaptacao e Preservacao da Marca |
| :--- | :--- | :--- | :--- |
| **Top Nav + Live Status Badge** | Header com Logo Old Friends, ancoras de navegacao e status do bar (Aberto/Atendendo) | imgi_2 (Brasao Oficial) | Brasao nitido a esquerda; links de secao no centro; botao Reservar Mesa com indicador verde pulsante. |
| **Hero Infinite Marquee Ticker** | OLD FRIENDS COSTELARIA • CHAPA E BRASA ARTESANAL • TRADICAO EM DIADEMA • | Texto Institucional Oficial | Tipografia display robusta em caixa alta, delimitada por bordas douradas sutis (#D4B27B). |
| **Hero Floating Centerpiece** | Chapa de ferro fundido quente fumegante com cortes nobres de costela e queijo coalho | imgi_33 (Chapa Venancio) | Substitui o cilindro metalico 3D da referencia por foto de alto apetite com vapor e iluminacao quente sobre base escura. |
| **Hero Bottom Left Meta** | Status do Salao, Horarios de Funcionamento e Endereco no Centro de Diadema | Dados do Google Maps (docs/00) | Bloco compacto com indicador de funcionamento e localizacao rapida (Av. N. Sra. das Vitorias, 359). |
| **Hero Bottom Right Editorial** | Manifesto da Casa: Tradicao boemia, cerveja estupidamente gelada e cortes especiais | Manifesto Oficial (docs/00) | Tipografia sans-serif limpa e estruturada com espacamento elegante sobre fundo #0D0D0D. |
| **Chapter Divider (• ->)** | Transicao para os Carros-Chefe da Casa | Identidade da Marca | Marcador dourado minimalista conduzindo o olhar para a secao gastronomica. |
| **Showcase Bento / Grid** | Cortes Nobres em Destaque: T-Bone Steak com guarnicoes e Torresmo de Rolo Pururuca | imgi_48 (T-Bone) e imgi_75 (Torresmo) | Cards com bordas arredondadas, iluminacao quente e selos de preparo artesanal. |
| **Interactive Accordion / List** | Menu de Especialidades: Costela na Chapa, Torresmo, Lanches, Escondidinhos e Bebidas | imgi_11, imgi_41, imgi_44, imgi_81, imgi_82 | Lista numerada (N°001 a N°005); ao interagir com a linha, o container lateral exibe a foto do prato em tempo real. |
| **Pricing / Packages Table** | Combos de Happy Hour, Baldes de Cerveja e Pacotes para Confraternizacoes | imgi_86 (Espetos/Balde) e imgi_65 (Buffet) | Cards tabulares com divisores finos (rgba(212,178,123,0.18)), itens inclusos e CTA Garantir no WhatsApp. |
| **Social Proof / Reviews** | Nota 4,3 estrelas no Google Maps (631 avaliacoes) com relatos reais de clientes | Dados Google (docs/00) | Modulo de depoimentos com estrelas douradas e destaques para o ambiente acolhedor e comida impecavel. |
| **Monumental Footer Watermark** | Tipografia monumental OLD FRIENDS + Colunas de Endereco, Horarios, Redes e Contato | imgi_2 + Dados Oficiais | Assinatura visual de encerramento em grande proporcao na cor trigo (#F5E6CC) com links uteis e setas diagonais. |

---

# C. MOTION CONTRACT

## 1. Top Navigation e Header
- **Gatilho**: Rolagem da pagina (scroll Y > 40px).
- **Alvo**: header.site-header.
- **Comportamento**: Transicao suave para fundo com efeito de desfoque (backdrop-filter: blur(12px), background-color: rgba(13, 13, 13, 0.92)), reducao sutil de padding vertical (de 20px para 12px) e adicao de borda inferior em rgba(212, 178, 123, 0.15) com duracao de 250ms ease.

## 2. Faixa de Marquee Continuo
- **Gatilho**: Carregamento da pagina / Execucao continua.
- **Alvo**: div.marquee-track.
- **Comportamento**: Deslocamento horizontal continuo via CSS (transform: translate3d(-50%, 0, 0)) a uma velocidade constante e fluida (duracao aproximada de 28s a 35s por ciclo). Ao passar o cursor (:hover), a velocidade reduz suavemente para 50% para facilitar a leitura.

## 3. Palco Central do Hero (Entrada e Flutuacao)
- **Gatilho**: Entrada da pagina / Viewport ativo.
- **Alvo**: Container da chapa quente (#hero-dish).
- **Comportamento**: Revelacao inicial com escala suave de 0.96 para 1.00 e opacidade de 0 para 1 em 800ms (cubic-bezier(0.16, 1, 0.3, 1)), seguida de sutil efeito de respiracao/vapor (transform: translateY(-4px) em ciclo lento de 6s ease-in-out alternado).

## 4. Revelador Visual da Lista de Especialidades (Interactive Menu Revealer)
- **Gatilho**: Evento mouseenter ou foco em item da lista (.menu-item).
- **Alvo**: Container de imagem de destaque (#menu-preview-image) e linha ativa (.menu-item.is-active).
- **Comportamento**: A linha ativa recebe destaque sutil de cor (color-accent-gold: #D4B27B) e deslocamento horizontal de +8px. A imagem do container lateral realiza uma transicao suave de opacidade (fade-in de 200ms) com leve ajuste de escala (scale(1.02) -> scale(1.00)), trocando a foto sem qualquer salto ou repaginacao.

## 5. Cards de Pacotes e Botoes de Acao (CTA Micro-interactions)
- **Gatilho**: Hover do usuario em cards de pacotes ou botoes de reserva.
- **Alvo**: .package-card e .btn-action.
- **Comportamento**: O card eleva sua superficie (background-color: #221C18, borda passa para rgba(212, 178, 123, 0.35)) com transicao de 200ms. O icone de seta diagonal no botao desloca-se +3px para a direita e -3px para cima (transform: translate(3px, -3px)).

## 6. Marca d Agua do Rodape (Footer Monumental Parallax)
- **Gatilho**: Rolagem ao alcancar o terco final da pagina.
- **Alvo**: .footer-monumental-text.
- **Comportamento**: Deslocamento vertical suave e progressivo (parallax scrub suave de 0 a 20px) revelando a imponencia da tipografia conforme o rodape entra no viewport.

---

# D. RESPONSIVE CONTRACT

## 1. Desktop Amplo e Padrao (>= 1024px)
- **Grid & Layout**: Largura maxima do conteudo em 1280px centralizada; margens laterais de 32px a 48px.
- **Hero**: Layout completo com marquee de altura 120px, palco central com imagem de 520px de largura e rodape do hero com metadados divididos nos cantos extremos.
- **Menu em Lista**: Estrutura lado a lado com 2 colunas — 55% para a lista de itens e 45% para o container fixo de pre-visualizacao fotografica.
- **Cards de Pacotes**: Grade de 2 colunas proporcionais com espacamento de 24px e alinhamento vertical dos botoes de acao na base.
- **Rodape**: Logotipo monumental em largura total (120px a 160px de altura de fonte), metadados a esquerda e 2 colunas de links operacionais com divisores capilares a direita.

## 2. Tablet Paisagem (768px a 1023px)
- **Header & Marquee**: Header reduz padding horizontal para 24px; marquee reduz tamanho de fonte para 64px com altura de 90px.
- **Menu em Lista**: Proporcao ajustada para 50%/50%, mantendo a imagem lateral com altura controlada (380px) e bordas arredondadas.
- **Cards de Pacotes**: Mantem 2 colunas com reducao de padding interno (24px para 20px).

## 3. Tablet Retrato (600px a 767px)
- **Hero**: O palco central redimensiona a imagem para 360px; os metadados inferiores se empilham em 2 linhas horizontais com espacamento equilibrado.
- **Menu em Lista**: A lista passa a ocupar 100% da largura; o container de imagem se posiciona acima da lista ou como gaveta expansivel para cada item ativo.
- **Cards de Pacotes**: Refluxo para coluna unica vertical (1 coluna), garantindo leitura confortavel e botoes de toque amplos.

## 4. Mobile (< 600px)
- **Header**: Compacto (56px de altura); logotipo com 32px; menu de links recolhido em botao hamburguer ou botao direto de WhatsApp com status Aberto.
- **Hero**: Marquee compacto com texto em 36px a 44px; imagem central com 280px a 320px; remocao de ornamentos perifericos excessivos para manter foco na comida e no CTA principal.
- **Menu em Lista**: Cada item funciona como accordion de toque: ao tocar no item, ele se expande exibindo breve descricao e a fotografia do prato integrada inline com proporcao 16:9.
- **Cards de Pacotes**: Cards verticais empilhados com largura total de 100%; botao de reserva fixo ou destacado na base da tela para conversao rapida com um toque.
- **Rodape**: Texto monumental reduzido proporcionalmente (48px a 64px); metadados e links empilhados em bloco unico com divisores horizontais.

---

# E. FORBIDDEN IDENTITY IMPORTS

Os seguintes elementos da referencia pxpush.com sao estritamente **PROIBIDOS** de serem importados como identidade do cliente:

- **Cores Proibidas da Referencia**:
  - Azul Eletrico / Cobalt Blue (#0000FF, #0500FF, tons ciano e azuis saturados).
  - Cinzas frios de estudio digital e fundos azuis celestes de nuvens sinteticas.
- **Tipografia & Personalidade Grafica Proibidas**:
  - Fontes futuristas/cyberpunk (Space Grotesk, Orbitron, Exo) ou fontes corporativas estereis.
  - Formatacoes de codigo ou versionamento de software (V.02, // DEPARTMENT OPEN, BG204478925).
- **Motivos Decorativos & Elementos Graficos Proibidos**:
  - Disquetes 3D de 3,5 polegadas, aneis cromados rotativos e scanlines de computacao retro-futurista.
  - Mockups de iPads, monitores de computador ou interfaces de software SaaS.
- **Estilizacao de Produtos & Conteudo Proibidos**:
  - Nomenclatura de planos em moeda estrangeira ou modelos de assinatura de software (Standard.PKG ,500/mo, Pro.PKG ,500/mo, Brand Sprint ,000).
  - Conceito de agencia ou estudio de design digital sob demanda.
- **Regra de Ouro**: A pagina final deve respirar e representar autenticamente a **Old Friends Costelaria** — um bar e restaurante rustico, acolhedor, com comida de verdade servida na chapa quente, cerveja estupidamente gelada e tradicao boemia em Diadema.

---

# F. IMPLEMENTATION PRIORITIES

1. **Estruturar o Shell Dark e Enquadramento Rustico**: Implementar o container principal com fundo #0D0D0D, superficie de cards #161412 e bordas de filigrana dourada rgba(212, 178, 123, 0.18).
2. **Construir a Barra de Navegacao Sticky com Status ao Vivo**: Desenvolver o header fixo com brasao imgi_2, ancoras e indicador verde pulsante de atendimento (🟢 Aberto Hoje).
3. **Desenvolver a Faixa de Marquee Continuo de Dupla Borda**: Criar o ticker infinito em CSS/RAF com tipografia display robusta da marca e separadores geometricos.
4. **Montar o Palco Central do Hero Gastronomico**: Integrar a fotografia da chapa quente fumegante (imgi_33) com metadados operacionais e manifesto nos cantos inferiores.
5. **Implementar a Lista Interativa com Revelador Fotografico**: Desenvolver a lista N°001 a N°005 com transicao suave de imagens dos pratos (imgi_11, imgi_41, imgi_44, imgi_81, imgi_82).
6. **Criar a Grade Bento dos Carros-Chefe**: Apresentar os destaques principais (imgi_48 T-Bone e imgi_75 Torresmo de Rolo) em cards refinados com selos de apetite.
7. **Construir os Cards Tabulares de Combos e Confraternizacoes**: Estruturar as opcoes de happy hour (imgi_86) e eventos (imgi_65) com checklists claros e botao de WhatsApp direto.
8. **Finalizar com o Rodape Monumental e Prova Social**: Aplicar o logotipo OLD FRIENDS em escala monumental, badge de 4,3 estrelas do Google Maps e tabela de links e localizacao completa.
