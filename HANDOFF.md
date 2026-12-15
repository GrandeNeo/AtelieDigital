# Handoff — Ateliê Digital

**Atualizado em:** 15/12/2026
**Branch:** `feat/seller-journey-prototype`

## 1. Objetivo

Manter e evoluir o protótipo mobile do Ateliê Digital, cobrindo as jornadas de comprador e vendedor. O trabalho mais recente focou na página de vitrine do vendedor: aproximar seus espaçamentos, card de produto e tipografia da tela principal. Também foi discutido como persistir produtos e artesãos entre sessões e dispositivos.

## 2. Em que pé as coisas estão

- A jornada demonstrativa do vendedor está implementada, incluindo cadastro da loja e de produto, plano, contato opcional, serviços, vitrine e painel de vendas.
- A vitrine do vendedor foi alinhada visualmente à tela principal em desktop e mobile. As verificações no navegador não encontraram rolagem horizontal nem erros de JavaScript.
- O fluxo do comprador existente foi preservado.
- As alterações estão **sem commit e sem push**. O worktree contém modificações em `metrics/Code.gs`, `prototipo/README.md`, `prototipo/index.html`, `prototipo/metrics.js` e `prototipo/produto-detalhe.html`, além de `prototipo/jornada-vendedor.html` ainda não rastreado.
- **Não há persistência compartilhada de catálogo.** Os produtos da vitrine são definidos no código; os dados do vendedor ficam na sessão do navegador. A proposta de usar Supabase foi discutida, mas ainda não implementada.
- O limite de tamanho original dos arquivos de imagem foi deixado de lado conforme pedido. As imagens são otimizadas no navegador para caber no armazenamento da sessão; não são enviadas a um serviço de armazenamento.

## 3. Arquivos envolvidos

- `prototipo/index.html` — tela principal/feed do comprador, entrada para a jornada do vendedor e texto de consentimento das métricas.
- `prototipo/jornada-vendedor.html` — fluxo do vendedor, formulários, prévia da loja e painel demonstrativo.
- `prototipo/produto-detalhe.html` — detalhe do produto; também é usado como prévia e carrossel no modo vendedor.
- `prototipo/metrics.js` e `metrics/Code.gs` — eventos permitidos e validação/coleta das métricas.
- `prototipo/README.md` — instruções, limitações e descrição das métricas.
- Especificação de referência: `Prototipo-jornada-vendedor.md`, na pasta de documentos FIAP do usuário.

## 4. O que mudou

- A jornada do vendedor inclui cadastro de loja com cidade e UF por sigla, seletor de cor com confirmação, confirmação ao sair com dados preenchidos e banner.
- O cadastro de produto permite até duas imagens com prévia em carrossel, formatação monetária, dimensões identificadas e validação de campos. As imagens são comprimidas antes de serem salvas na sessão.
- O plano Premium é selecionado por padrão e os planos usam seleção exclusiva. O contato usa um único campo para WhatsApp ou e-mail, com máscara/validação e botão para recusar contato. O contato digitado não é armazenado nem enviado nas métricas.
- A vitrine apresenta imagem, descrição, prazo e preço do produto; o painel inclui visitas mensais. A página de detalhe existente abre em modo vendedor.
- O contêiner, os pontos de quebra e a grade da vitrine acompanham a tela principal. Card, fontes e tamanhos tipográficos foram alinhados aos estilos da página principal.
- A jornada do comprador já contempla feed de produtos, busca, detalhe, frete, sacola, checkout demonstrativo e métricas consentidas; a busca ignora acentos.

## 5. O que deu errado e por quê

- Não foi possível fazer a checagem de sintaxe com Node.js porque o executável não está instalado neste ambiente. A execução foi validada diretamente no navegador, incluindo navegação e formulários.
- Um teste automatizado de contato encontrou dois botões com nomes parcialmente coincidentes; foi corrigido usando correspondência exata. Não era defeito da interface.
- Em um teste do carrossel, as duas imagens de teste eram idênticas, então comparar as URLs não mostrava mudança. O indicador e a legenda confirmaram que o carrossel avançava.
- Uma tentativa de patch usou um seletor CSS inexistente; ela não alterou arquivos. O trecho correto foi relido e aplicado em seguida.
- `git diff --check` passou nas verificações finais.

## 6. Próximo passo

Para persistir o catálogo para todos os usuários, decidir e implementar um backend. A recomendação discutida foi Supabase: tabelas para artesãos e produtos, autenticação, Storage para imagens e políticas de acesso para que cada vendedor altere apenas seus próprios dados. Depois, substituir os dados estáticos da vitrine e o estado local do vendedor por consultas e gravações no backend. Isso ainda requer definir quais dados serão públicos e as regras de privacidade/LGPD.

Antes de publicar as métricas da jornada do vendedor, atualizar e republicar o Apps Script conforme as instruções do README. Fazer commit, push ou merge somente após solicitação explícita.
