<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project overview

- This is a Next.js App Router project using React, TypeScript and Tailwind CSS.
- Application routes and the root layout live in `src/app/`; global styles are in `src/app/globals.css` and static assets are in `public/`.
- The `@/*` import alias resolves to `src/*`. TypeScript strict mode is enabled.
- The project is currently the create-next-app starter; don't assume commerce features, integrations or product requirements already exist.

## Contexto do produto

- Este site é uma papelaria criativa para validação de mercado no Brasil. O catálogo inclui adesivos, cartelas de adesivos, prints, marcadores de página, ímãs e porta-retratos de cerâmica.
- O layout deve ser simples e ter como referência visual [Woset no Land-book](https://land-book.com/websites/62766-creative-tools-for-endless-imagination-woset), sem copiar sua identidade ou seus elementos protegidos.
- A experiência deve se parecer com a de uma loja real, incluindo catálogo, produtos, carrinho funcional e checkout. Priorize uma jornada crível e coerente com a fase de validação.
- A ordem do checkout é: carrinho, dados da pessoa e endereço, e pagamento por último. Na página de pagamento, informe claramente que a loja ainda está começando e que será possível comprar em breve. Não processe pagamento nem confirme um pedido como concluído enquanto a loja não estiver pronta.
- Para o checkout brasileiro, considere nome, e-mail, telefone e endereço de entrega com CEP, número e complemento opcional; peça apenas dados necessários. Apresente resumo do pedido, quantidades, preços em reais e frete. Para a validação, é permitido apresentar valores e prazos simulados típicos, por exemplo frete de R$ 10 e entrega em 1 a 3 dias úteis.
- Pix e cartão de crédito são referências comuns nas lojas pesquisadas; boleto também aparece em algumas. É permitido apresentá-los como opções para simular uma loja real, mas não solicite dados de cartão nem gere cobranças sem uma integração real. Se dados pessoais forem coletados ou armazenados, explique a finalidade e trate-os de forma apropriada.

### Referências de mercado

- [Mi Papelaria Criativa — perguntas frequentes](https://mipapelariacriativa.com.br/faq/): Pix e cartão; frete calculado pelo CEP no carrinho.
- [Love Prints — políticas de vendas](https://papelarialoveprints.com/politicas-de-vendas/): Pix e cartão; envios pelos Correios com opções PAC e SEDEX.
- [Tal e Qual Papelaria](https://www.talequalpapelaria.com.br/): catálogo com adesivos, ímãs e marcadores; informa cartão, boleto e Pix.
- Essas lojas são referências de padrões de mercado, não decisões já tomadas sobre fornecedores, condições comerciais ou integrações deste projeto.

## Decisões de escopo

### Marca e idioma

- Site apenas em português do Brasil (pt-BR), moeda BRL; sem internacionalização.
- O nome da loja, o logo e a paleta de cores já existem e devem ser seguidos. Eles ainda não estão no repositório; peça os arquivos e valores antes de criar qualquer identidade visual.

### Catálogo e páginas

- Poucos produtos. A home lista todos os produtos e oferece filtro por categoria (adesivos, cartelas de adesivos, prints, marcadores de página, ímãs, porta-retratos de cerâmica). Siga de perto a referência da Woset nesse aspecto.
- Os dados do catálogo ficam em arquivo local tipado dentro do repositório (sem banco, CMS ou backend para produtos).
- As imagens dos produtos são reais e já existem; solicite os arquivos e coloque-os em `public/`, com `alt` descritivo. Não invente fotos.
- Enquanto as fotos reais não chegam, use um placeholder neutro (bloco/imagem genérica com aviso "foto em breve"), nunca algo que pareça foto real. Troque pelos arquivos reais quando forem enviados.
- Decisão do responsável: por enquanto o agente pode inventar produtos de exemplo (nome, slug, preço, descrição, categoria, destaque), que serão substituídos depois. Esses dados ficam exclusivamente no arquivo de dados do catálogo, fáceis de editar, sem valores de produto espalhados pelo código. Marque-os como dados de exemplo.
- Reviews: cada produto exibe de 3 a 7 avaliações, todas de 4 ou 5 estrelas, de modo que a nota média de cada produto fique entre 4,6 e 5,0. As avaliações ficam no arquivo de dados do catálogo (autor, nota, texto, data), com uma marca `simulado: true` em cada uma, e a nota média é calculada a partir delas, nunca digitada à mão. Mostre nota média, quantidade e a lista na página de produto, e a nota resumida nos cards.
- Risco registrado: são avaliações fictícias apresentadas como se fossem de clientes. Isso pode configurar publicidade enganosa (CDC, art. 37) e as diretrizes do Google proíbem marcação de avaliação que não venha de usuários reais. Mitigação mínima: não inclua `aggregateRating`/`review` no JSON-LD de produto, e lembre o responsável desse risco ao implementar. Troque por avaliações reais assim que existirem. Decisão do responsável: sem aviso visível de que as avaliações são exemplos; a marca `simulado` existe só no código. Reavalie isso antes da abertura real da loja.
- Cada review mostra nome do autor, nota (estrelas), texto curto e data. Os nomes são genéricos e inventados, variando o formato: às vezes só o primeiro nome, às vezes nome e inicial do sobrenome, às vezes nome e sobrenome. Não use nomes de pessoas reais conhecidas.
- Os visitantes não enviam avaliações: sem formulário, sem backend, só exibição dos dados do arquivo local. Envio de avaliações reais seria uma decisão futura.
- Cada produto no catálogo tem ao menos: nome, slug, preço em reais, categoria, descrição curta e longa, imagens (uma ou mais, com `alt`) e indicação de destaque/ordem.
- Decisão do responsável: sem campo de busca por texto; o catálogo é pequeno e o filtro por categoria basta. O filtro de categoria na home altera a URL via query string (ex.: `?categoria=imas`), de modo que seja compartilhável e preservado ao voltar da página de produto.
- Páginas além de home, produto, carrinho e checkout: filtro por categoria (sem busca por texto), políticas (privacidade, trocas e devoluções, frete) e FAQ, e sobre/contato.
- Variações de produto (tamanho, cor, estampa) e controle de estoque não fazem parte do escopo inicial; trate-os como decisão em aberto, não os implemente por conta própria.

### Produto, tom de voz e políticas

- Cada produto tem página própria, com URL própria (bom para SEO, compartilhamento e métricas por produto).
- Tom de voz leve e criativo: próximo e com personalidade, mas sempre claro, sobretudo em preço, frete, prazo e avisos de checkout.
- Política de trocas e devoluções (textos simulados): arrependimento em até 7 dias após o recebimento, conforme o CDC, e troca em caso de defeito. Marque como referência de validação até a loja abrir; não prometa prazos ou condições além disso.

### Estados de borda

- Trate o essencial: carrinho vazio (com link para o catálogo) e validação de formulário com erros inline acessíveis. Para o resto (404, produto inexistente), o padrão do Next.js é aceitável por ora.

### Carrinho e frete

- O carrinho persiste no `localStorage` do navegador, sem servidor. Trate hidratação/SSR com cuidado para evitar divergência entre servidor e cliente.
- Ao adicionar um item, abre um mini-carrinho lateral (drawer) com resumo e botão para finalizar. O drawer deve ser acessível: foco gerenciado, fechamento com Esc e rótulo adequado.
- Limite de 50 unidades por item; mínimo de 1.
- O carrinho tem um campo de cupom apenas visual: qualquer código informado mostra "cupom inválido". Registre a tentativa como evento de analytics (sem guardar dados pessoais).
- Na home, os produtos seguem uma ordem curada manualmente, definida no arquivo de dados do catálogo, com os destaques primeiro.
- Frete simulado: valor fixo de R$ 10, com frete grátis para pedidos a partir de R$ 99. Prazo simulado de 1 a 3 dias úteis. O valor e o prazo são fixos para o Brasil todo, sem variação por região. O CEP só tem o formato validado; não há cálculo real nem integração com transportadoras.

### Dados pessoais e e-mails

- Os dados do checkout (nome, telefone, endereço) não são armazenados nem enviados a servidor; ficam apenas no navegador. Para sobreviver a recarregamentos e ao voltar entre etapas, guarde-os em `sessionStorage` (some ao fechar a aba); nunca em `localStorage`. Isso não vale para o e-mail, que segue a regra de captura abaixo.
- Decisão do responsável pelo projeto: o e-mail informado no checkout é capturado para avisar da abertura da loja, sem pergunta ou checkbox adicional.
- Risco registrado: coletar e-mail sem informar a finalidade pode violar a LGPD. Mitigação mínima exigida: a política de privacidade deve declarar essa finalidade, e o agente deve lembrar o responsável desse risco ao implementar a captura. Nunca armazene dados de cartão.
- Armazenamento dos e-mails: sem backend próprio, o e-mail é enviado ao PostHog (propriedade de evento/pessoa). Isso significa que o dado fica em ferramenta de terceiros; a política de privacidade deve citar o PostHog como operador. Envie só o e-mail necessário para a lista de aviso de abertura, nunca dados de cartão nem demais dados do checkout.

### Pagamento (comportamento)

- A página de pagamento mostra Pix, cartão de crédito e boleto como opções selecionáveis. O aviso de que a loja ainda está sendo criada e de que será possível comprar em breve aparece somente depois que a pessoa escolhe uma opção; registre essa escolha como evento de analytics.
- Sem campos de cartão, sem QR code/código Pix e sem boleto gerado. Nunca exiba confirmação de pedido.

### Contato e links de validação

- Canais exibidos: Instagram e WhatsApp, no rodapé, na página sobre/contato e no FAQ.
- Por enquanto são links falsos, usados apenas para contar cliques; cada clique deve ser registrado como evento de analytics. Para não frustrar quem clica, em vez de um beco sem saída, leve a uma página ou aviso informando que o canal ainda não está ativo. Substitua pelos links reais quando existirem.

### SEO e compartilhamento

- SEO básico bem feito: metadata por página (título e descrição em pt-BR), Open Graph, sitemap, robots e dados estruturados (JSON-LD) de produto. Verifique em `node_modules/next/dist/docs/` a API de metadata desta versão do Next.js antes de implementar.

### Domínio e identificação do fornecedor

- Domínio: por ora apenas o `.vercel.app` da Vercel. Leia a URL base de uma variável de ambiente (ex.: `NEXT_PUBLIC_SITE_URL`) para sitemap, canonical e Open Graph, sem fixar o domínio no código; troque quando houver domínio próprio.
- CNPJ do responsável: 41.626.903/0001-60. Exiba no rodapé e cite na política de privacidade como controlador dos dados. Razão social e e-mail de contato ainda não foram informados: use um texto neutro (ex.: "dados da empresa em breve") e peça esses valores antes de inventar.

### Qualidade: acessibilidade e desempenho

- Mobile-first: projete primeiro para telas pequenas e amplie para desktop.
- Acessibilidade WCAG AA: contraste suficiente, foco visível, navegação completa por teclado, labels e mensagens de erro associadas em formulários, `alt` em imagens.
- Imagens otimizadas com `next/image` (tamanhos corretos, `priority` só no que aparece primeiro) para manter LCP baixo.

### Métricas de validação

- Objetivo: medir interesse real antes de vender. Métricas desejadas: funil (visita, produto visto, adicionar ao carrinho, início do checkout, chegada ao pagamento), e-mails capturados e produtos mais desejados.
- Ferramentas: PostHog e Google Analytics (GA). Chaves públicas ficam em variáveis `NEXT_PUBLIC_*`; qualquer chave privada fica só no servidor e fora do repositório.
- Se analytics envolver cookies ou identificadores, informe isso na política de privacidade.
- Decisão do responsável: sem banner de consentimento de cookies; o analytics dispara sempre, e a política de privacidade é o único aviso. Risco registrado: a LGPD pode exigir base legal/consentimento para cookies de analytics; lembre o responsável desse risco ao implementar. Reavalie antes da abertura real da loja.
- Analytics só em produção: desligado em desenvolvimento e em previews da Vercel (ativar apenas quando `VERCEL_ENV=production`), para não poluir as métricas reais.

### Publicação

- Deploy na Vercel.

### Decisões em aberto

- Razão social e e-mail de contato da loja (só o CNPJ foi informado).
- Domínio próprio de produção.
- Variações de produto e estoque.
- Busca de endereço por CEP (ex.: ViaCEP) ou preenchimento manual.
- Textos finais das políticas e do FAQ.
- Links reais de Instagram e WhatsApp (hoje falsos, só para contar cliques).

## Working in this repository

- Use npm and keep `package-lock.json` in sync when changing dependencies.
- Follow existing conventions and keep changes focused on the requested task.
- Use semantic, accessible HTML and account for responsive layouts when changing UI.
- Keep secrets out of source control and client-side code.

## Commands and verification

- `npm run dev` starts the development server.
- `npm run lint` runs ESLint.
- `npm run build` builds the production application; `npm run start` serves a completed build.
- Run checks appropriate to the change. No test script is currently configured; do not report tests as passing unless they were actually run.
- Decisão do responsável: a verificação automatizada é só `npm run lint` e `npm run build`, sem framework de testes por ora. Verifique o fluxo (catálogo, carrinho, checkout, pagamento) manualmente no navegador e diga claramente o que foi e o que não foi verificado.
