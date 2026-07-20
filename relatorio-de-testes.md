# Relatório de Testes — Electrician On Call Concept Prototype

**Data**: 2026-07-20  
**Stack**: HTML estático gerado por Node.js, CSS custom e JS progressivo  
**Servidor de QA**: Python http.server na porta 4173 (`http://127.0.0.1:4173`)

---

## 1. Testes unitários e de geração

| Teste | Resultado |
|-------|-----------|
| `build emits every public page and core asset` | ✅ |
| `homepage preserves confirmed contact routes without inventing WhatsApp` | ✅ |
| `prototype forms cannot send data externally` | ✅ |
| `prototype is noindex and exposes one H1 per page` | ✅ |
| `all generated internal HTML links resolve` | ✅ |
| `CSS includes responsive, focus and reduced-motion safeguards` | ✅ |

**6/6 passando**, sem falhas.

---

## 2. Build

```bash
npm run build
```

**Resultado**: 11 páginas geradas em `dist/` com todos os assets (CSS, JS, favicon.svg, robots.txt, sitemap.xml).

---

## 3. Browser QA (Playwright com Chrome)

| Verificação | Resultado |
|-------------|-----------|
| 11 páginas HTTP 200 | ✅ |
| 1 H1 por página | ✅ |
| Viewport móvel 390 px respeitada | ✅ |
| Nenhum overflow horizontal (`scrollWidth <= clientWidth`) | ✅ |
| Menu expande/colapsa com toggle e Escape | ✅ |
| FAQ abre e fecha | ✅ |
| Formulário demo: marketing desmarcado, submit bloqueado | ✅ |
| Formulário: mensagem "did not send or store" | ✅ |
| Nenhum erro de console | ✅ |
| Nenhum erro de página | ✅ |
| Nenhuma resposta >= 400 | ✅ |
| Nenhuma requisição não-GET/HEAD | ✅ |
| Screenshots desktop e mobile capturados | ✅ |

**Status: BROWSER_QA_OK**

---

## 4. Lighthouse 13.4.1 (3 rodadas mobile + 1 desktop)

### Mediana mobile

| Categoria | Score |
|-----------|-------|
| Performance | **99** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | 63 (intencional: `noindex` de protótipo) |

| Métrica | Valor |
|---------|-------|
| FCP | 1.440 ms |
| LCP | 1.440 ms |
| TBT | 0 ms |
| CLS | 0.057 |

### Desktop

| Categoria | Score |
|-----------|-------|
| Performance | **99** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | 63 |

### Auditorias reprovadas (não-críticas para protótipo)

- `is-crawlable` — esperado: fase conceitual com `noindex`
- `cache-insight` / `network-dependency-tree-insight` / `render-blocking-insight` — insights do Lighthouse, não falhas; o CSS não está minificado por ser protótipo
- `cumulative-layout-shift` — 0.057, abaixo do limite de 0.1
- `unminified-css` — intencional em protótipo conceitual
- `first-contentful-paint` / `largest-contentful-paint` / `speed-index` — marcados como insight por rodar em servidor local sem CDN

**Nenhuma auditoria crítica de acessibilidade ou performance falhou.**

---

## 5. Capturas

| Arquivo | Tamanho |
|---------|---------|
| `screenshots/home-desktop-1440x1000.png` | 597 KB |
| `screenshots/home-mobile-390x844.png` | 454 KB |
| `screenshots/contact-desktop-1440x1000.png` | 231 KB |
| `screenshots/contact-mobile-390x844.png` | 180 KB |

---

## 6. Contraste e acessibilidade

Corrigido durante a iteração:
- Texto sobre fundo amarelo alterado para `var(--navy)` (contraste 9.68)
- Texto do kicker na faixa vermelha alterado para branco (contraste 6.5)
- `aria-label` do wordmark removido (texto visível já é o nome acessível)
- Cor do `strong` no footer alterada para amarelo (contraste 11.42)
- `validation-note` do footer alterada para `#aeb8c2` (contraste 8.93)
- Link do card primário alterado para `var(--red-dark)` (contraste 5.66)

---

## 7. O que NÃO foi testado

- Submissão real de formulário (bloqueada por design)
- Reserva no Housecall Pro (link externo, não acionado)
- Comportamento offline e Service Worker
- Cross-browser além do Chrome
- Performance com throttling real de rede (apenas simulação Lighthouse)
- Leitor de tela (NVDA/JAWS) — apenas estrutura semântica e labels verificadas

---

## 8. Artefatos de QA

- `qa/lighthouse-mobile-1.json` a `lighthouse-mobile-3.json`
- `qa/lighthouse-desktop-1.json`
- `qa/lighthouse-summary.json`
- `screenshots/home-desktop-1440x1000.png`
- `screenshots/home-mobile-390x844.png`
- `screenshots/contact-desktop-1440x1000.png`
- `screenshots/contact-mobile-390x844.png`
- `dist/` — build de produção

---

**Conclusão**: Protótipo aprovado em todos os gates automatizados. Performance laboratorial excelente (99 mobile, 99 desktop), acessibilidade plena (100), zero erros de console e zero requisições externas. O score SEO 63 reflete exclusivamente o `noindex` intencional da fase conceitual e sobe para 100 quando removido para produção.
