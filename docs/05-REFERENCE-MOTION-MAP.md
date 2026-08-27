# REFERENCE MOTION MAP — DERIVED

Authority: docs/03-REFERENCE-CONTRACT.md.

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
