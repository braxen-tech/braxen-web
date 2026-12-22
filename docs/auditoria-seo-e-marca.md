# Auditoria SEO e revisão de marca — home da Braxen (pt)

Base: leitura do código do repositório (sem dados de Ahrefs/Search Console; os conectores não estão autorizados). Volumes e dificuldade de palavras-chave NÃO foram medidos.

## SEO técnico e on-page

| Item | Situação antes | Ação |
|---|---|---|
| Título e descrição da home | Título longo (>60) e promessa vaga | Reescritos: "Braxen Tech \| Agentes de IA e software sob medida", descrição ~150 caracteres com CTA (feito) |
| H1 | Frase sem termo de busca | Mantido o tema "tempo", com "Agentes de IA, software sob medida e squads" no parágrafo seguinte (feito) |
| `<main>` e landmarks | Ausente | Adicionado (feito) |
| FAQ | Existia em mensagens mas não era renderizado, sem schema | Renderizado + JSON-LD FAQPage (feito) |
| Lista de setores | Hardcoded em inglês nos 3 idiomas, com setores sem lastro (Governo, Aviação, Cripto) | i18n e só setores citados no próprio site (feito) |
| Poster do vídeo | `/hero-poster.jpg` não existe (404) | Removido; vídeo carrega após o `load` (feito) |
| Vídeo do hero | `hero-2.mp4` com 35 MB | Carga tardia (feito). **Pendente:** recomprimir para ≤4 MB e gerar um poster |
| Imagens dos cases | `<img>` sem dimensões | `next/image` com `sizes` (feito) |
| Links `#` e `#cases` sem destino | "Ver todos" apontava para `#` | Substituído por CTA para `#contato` (feito) |
| Sitemap | `lastModified: new Date()` em todas as URLs | **Pendente:** usar datas reais |
| Páginas de cases | Fora do sitemap | **Pendente:** incluir as 4 URLs |
| Hreflang/canonical | Corretos | — |
| Palavras-chave sugeridas (a validar com ferramenta) | — | "agentes de IA para WhatsApp", "automação de atendimento", "software sob medida", "squad de tecnologia / alocação de desenvolvedores", "chatbot para clínicas" |

## Revisão de marca e copy

Voz inferida do site: direta, humana, foco em "tempo". Mantida; removidos jargões e promessas sem prova.

| Problema | Gravidade | Decisão |
|---|---|---|
| Números sem fonte ("80%", "3x", "R$ 3M+") e depoimentos com nomes e cargos | Alta | Não exibidos na home. **Pendente:** só publicar com autorização e fonte real |
| "Lideraram tecnologia em empresas de alto crescimento" | Média | Reescrito para algo verificável (sócios-fundadores trabalhando direto no projeto) |
| CTA "Quero meu tempo de volta" (vago) | Média | "Solicitar diagnóstico" / "Falar com a Braxen" |
| "Sem processo seletivo, sem ramp-up" | Baixa | Mantido; ressalvar prazos no contrato |
| Prazos "2 a 4 semanas" e "resposta em 24h" | Média | Mantidos (vêm do FAQ original); confirmar que são cumpridos |
| Tom de "Quem cuida do seu tempo" | Baixa | Mantido |

## Páginas de produto (AI Agents, Tech Squads, Clínicas) — pt/en/es

- Metadata (título, descrição, OG) reescrita nos 3 idiomas, com termo de busca no início e CTA.
- Hero e CTAs: "Solicitar proposta" em AI Agents e Clínicas; Clínicas sem a promessa "reduzindo drasticamente os custos".
- Motion: Lenis global, barra de progresso dourada, título serifado com palavra rotativa em dourado, hero que sobe e esmaece no scroll.
- Pendente de decisão: Clínicas exibe "10x", "85%" e "8x" sem fonte; Tech Squads cita estudos de mercado (fontes já listadas na página). Confirmar antes de manter.
- Os menus das páginas de produto ainda são diferentes do menu da home.
