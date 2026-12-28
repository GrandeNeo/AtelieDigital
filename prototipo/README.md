# Ateliê Digital — protótipo mobile

Protótipo mobile navegável do Ateliê Digital. A página principal usa um feed experimental de produtos com carregamento contínuo.

## Acessar o protótipo publicado

Abra o [menu principal](https://GrandeNeo.github.io/AtelieDigital/). A página de detalhe, a sacola e a finalização demonstrativa estão conectadas ao fluxo principal.

O site é público; o checkout e a customização de loja utilizam um login fictício. Os 14 produtos, artesãos, preços e prazos são demonstrativos; as imagens ilustrativas são carregadas do Pexels. O frete e a finalização da compra são demonstrações, sem consulta a transportadoras ou pagamento real. O feed repete a seleção de produtos para simular carregamento infinito.

Para experimentar a jornada do vendedor, use o link **Vender na plataforma** no destaque da página principal. O fluxo percorre a recepção, cadastro demonstrativo da loja e do produto, plano, contato opcional, serviços e vitrine. É possível adicionar até duas imagens ao produto e uma imagem de banner; elas são otimizadas e mantidas apenas na sessão do navegador. Ao abrir o produto, o vendedor usa a página de detalhe existente em modo de prévia; salvar e adicionar à sacola são substituídos por uma opção de edição demonstrativa. Não há criação real de conta, cobrança ou envio de contato.

### Nova jornada do artesão

Acesse a nova jornada diretamente pela URL [jornada-artesao.html](jornada-artesao.html). A cor escolhida personaliza as etapas e a prévia da loja. Na jornada e na customização da loja, use o botão no canto da prévia para incluir ou trocar a imagem do banner. A sessão da jornada fica apenas na aba; o contato informado no diálogo final de agradecimento é fictício e não é armazenado nem enviado. Ao finalizar, os dados da jornada são apagados e a recepção é exibida novamente.

Na primeira visita às etapas de loja e produto, um guia destaca os campos e apresenta dicas flutuantes com botões de navegação, sem deslocar o formulário. Nas imagens, a dica fica dentro da prévia; nas demais etapas, fica preferencialmente acima do campo, com rolagem para acompanhar o destaque. Ele também avança ao usar os botões destacados, escolher uma opção ou cor, ou sair de um campo válido para outro campo. Nos seletores de imagem e cor, o avanço aguarda o retorno ao aplicativo. O destaque é animado, respeitando a preferência de movimento reduzido do dispositivo. O guia pode ser fechado a qualquer momento e não reaparece ao voltar ou recarregar a etapa durante a mesma jornada. As dicas dos campos de dimensões aparecem quando o artesão abre o diálogo; os valores devem ser preenchidos e salvos normalmente.

## Abrir os modelos

Abra `modelos.html` para comparar as duas propostas alternativas:

- `modelo-1-vitrine.html` — foco em histórias, identidade e inspiração.
- `modelo-2-descoberta.html` — foco em busca, filtros e descoberta rápida.
- `index.html` — menu principal atual com feed de produtos.

As páginas do protótipo principal usam armazenamento local do navegador para manter favoritos e itens da sacola entre telas. As fotos precisam de conexão com a internet.

Ao entrar, use **Minha loja** no menu inferior para abrir a loja demonstrativa Artesão's Bikeparts e **Customizar loja** no banner para editar seus textos, cor e imagem. As alterações salvas são compartilhadas entre abas abertas do protótipo no mesmo navegador e removidas ao sair da conta ou fechar todas essas abas. O navegador pode recuperar a sessão ao restaurar abas. Não há publicação no servidor nem compartilhamento entre dispositivos; o login e o acesso à edição são apenas demonstrativos.

Na página da loja, usuários com login demonstrativo veem um botão flutuante que abre uma conversa real no WhatsApp em outra aba.

Ao entrar, use **Mais > Meu Plano** no menu inferior para comparar os planos Básico e Premium. O Básico é o padrão. Salvar mantém a escolha somente durante a sessão e a compartilha entre abas; Cancelar descarta a seleção. Os valores são ilustrativos: não há contratação ou cobrança. A sincronização de alterações de plano requer BroadcastChannel e Web Locks. Em **Mais > Benefícios**, o plano Premium permite explorar exemplos de serviços. **Mais > Minhas vendas** exibe um resumo com números ilustrativos.

Na loja demonstrativa, use o lápis para editar o produto existente ou **Adicionar produto** para cadastrar outro. O limite é de dois produtos, incluindo o original. Cada produto aceita uma ou duas imagens; use a galeria para incluir, excluir e definir a capa. Todos os campos são obrigatórios, incluindo o rótulo e as dimensões: peso em gramas e altura, largura e comprimento em centímetros, como números inteiros positivos. Salvar as dimensões no diálogo apenas as aplica ao rascunho; é necessário salvar o produto para persistir as alterações. O preço inclui uma comissão demonstrativa de 10%, e o formulário mostra o valor restante para o artesão. Informe zero nos dois prazos para pronta entrega. Após a confirmação, as alterações seguem as mesmas limitações de sessão da customização da loja e aparecem nas demais telas. Ao sair ou encerrar a sessão, o produto original é restaurado e o produto temporário é removido da sacola e dos favoritos. A edição entre abas requer um navegador com suporte a BroadcastChannel e Web Locks.

## O que dá para explorar

- Busca de produtos.
- Feed de produtos com carregamento contínuo.
- Página de detalhes de produto com galeria e consulta demonstrativa de CEP.
- Favoritos e sacola demonstrativa, com quantidades e total.
- Checkout demonstrativo com previsão de produção e entrega, PIX fictício e parcelamento ilustrativo no cartão.
- Jornada do vendedor com cadastro demonstrativo, seleção de plano e serviços, vitrine e painel de vendas ilustrativo.
- Navegação adaptada para telas mobile.

São demonstrações de interface; a conta, o frete, os pagamentos e os pedidos não são reais nem integrados a serviços externos.

## Métricas para o teste com compradores

Com um endpoint configurado, o protótipo pode registrar eventos de descoberta e compra demonstrativa. Antes de iniciar, cada participante pode consentir ou continuar sem compartilhar métricas. A coleta usa um identificador aleatório por aba; o Google pode processar metadados técnicos da conexão. Os eventos registrados são:

- buscas estabilizadas após 800 ms, apenas com a quantidade de resultados; o texto pesquisado não é enviado;
- visualização e adição de produtos à sacola, usando somente o identificador do produto;
- cálculo de frete na página de produto ou na sacola, sem enviar CEP ou valor;
- solicitação de checkout, início do checkout e conclusão demonstrativa, sem enviar valores, método de pagamento ou dados de conta.
- ações principais da jornada do vendedor, incluindo etapas concluídas, plano e serviços escolhidos e se a pessoa gostaria de receber contato; textos, imagens, e-mail e WhatsApp não são enviados.
- abertura, salvamento e cancelamento da customização da loja, sem enviar textos, cores ou imagens.
- visualização de lojas e abertura, salvamento e cancelamento do cadastro ou da edição de produto, sem enviar dados digitados, preços ou imagens.
- abertura, salvamento e cancelamento da seleção de plano da loja; no salvamento, é enviado apenas o identificador do plano escolhido.
- na nova jornada do artesão, abertura e finalização, conclusão e retorno de etapas (`welcome`, `store`, `product`, `plan`, `benefits` ou `preview`) e escolha de contato no diálogo final (`wanted` ou `declined`); não são enviados dados pessoais. O retorno identifica a etapa da qual a pessoa voltou.

A conclusão registrada é do checkout do protótipo, não de uma venda real. As métricas não medem confiança ou compreensão; continuem usando o formulário pós-teste para essas respostas.

### Publicar o coletor

1. Crie uma planilha Google e copie o ID da planilha, que aparece entre `/d/` e `/edit` na URL.
2. Crie um projeto no Google Apps Script, copie o conteúdo de `../metrics/Code.gs` e substitua `REPLACE_WITH_GOOGLE_SHEET_ID` pelo ID da planilha.
3. Execute `setupEventSheet()` uma vez e autorize o acesso à planilha.
4. Em **Implantar > Nova implantação**, escolha **App da Web**, execute como você e permita acesso a qualquer pessoa. Copie a URL de implantação terminada em `/exec`; abri-la no navegador deve retornar `{"ok":true,"service":"atelie-metrics"}`.
5. Configure a URL de implantação em `metrics-config.js`. A URL fornecida para este teste já está configurada nessa branch; atualize-a se criar outra implantação.
6. Para aceitar os eventos da jornada de vendedor, da nova jornada do artesão, customização, produtos e seleção de plano da loja, atualize o projeto Apps Script com `../metrics/Code.gs` e publique uma nova versão da implantação do app da Web. A aba `Resumo` é reconstruída com as novas colunas quando um evento é recebido.
7. Integre a branch à `main` para publicar a atualização no GitHub Pages. Se o endpoint estiver vazio ou inválido, nenhuma métrica será enviada e o aviso de consentimento não será exibido.

O endpoint do Apps Script é público. Ele valida os eventos aceitos, mas esta configuração é destinada a um teste pequeno com dados de baixo risco, não a um sistema de produção. Não inclua nomes, e-mails, senhas, CEPs ou dados de pagamento nos eventos.

A planilha terá uma aba `Eventos` com os registros individuais e uma aba `Resumo` com contagens por identificador de sessão.

Como o navegador envia os eventos em segundo plano, ele não consegue confirmar que cada linha foi gravada. Faça um teste piloto e confira as abas `Eventos` e `Resumo`, mantendo o formulário pós-teste como fonte para confiança e compreensão.
