# MASF no ar — passo a passo (tudo grátis, sem cartão)

Ordem que não queima benefício: GitHub → Cloudflare Pages (site no ar com endereço grátis) → Neon (banco) → domínio grátis do Student Pack combinando com o @ do Instagram → link na bio + primeiro post.

Regras de ouro:
- Senha, código e a `DATABASE_URL` do Neon NUNCA vão no chat, no GitHub nem em print. Ela só é colada dentro do Cloudflare (passo 3).
- Domínio grátis: desligar renovação automática e anotar a data de vencimento na Central de Benefícios no dia do resgate.
- Heroku/Azure/Google Cloud/AWS: NÃO ativar agora. O relógio dos créditos começa na ativação.

## 1. GitHub — guardar o código (10 min)
1. Entre em github.com com sua conta (a do Student Pack).
2. Botão **New repository** → nome `masf-site` → **Public** → Create.
3. Na página do repositório: **uploading an existing file** → arraste TODOS os arquivos desta pasta (index.html, css, js, assets, functions, schema.sql) → **Commit changes**.
   - Não suba nenhuma senha. Não há senha nestes arquivos.

## 2. Cloudflare Pages — site no ar (10 min, sem cartão)
1. Crie conta grátis em dash.cloudflare.com (pode entrar com Google).
2. Menu **Workers & Pages** → **Create** → aba **Pages** → **Connect to Git** → autorize o GitHub → escolha o repositório `masf-site`.
3. Build settings: framework **None**, build command **vazio**, output directory **`/`** (raiz). → **Save and Deploy**.
4. Em ~1 minuto o site abre num endereço tipo `masf-site.pages.dev`. Esse já pode ir na bio do Instagram hoje.
5. Toda vez que você mudar o código no GitHub, o Cloudflare republica sozinho.

## 3. Neon — banco de dados grátis (10 min, sem cartão)
1. Crie conta em neon.tech (entrar com GitHub é o mais rápido).
2. **Create project** → nome `masf` → região mais perto (São Paulo, se aparecer) → Create.
3. Menu **SQL Editor** → cole o conteúdo de `schema.sql` → **Run**. Isso cria a tabela `quote_requests`.
4. Botão **Connect** → copie a **connection string** (começa com `postgresql://`). Não mande pra ninguém.
5. No Cloudflare: seu projeto Pages → **Settings → Environment variables** → **Add variable**: nome `DATABASE_URL`, valor = a connection string colada → Save.
6. **Deployments → Retry deployment** (ou faça qualquer commit no GitHub) para a variável valer.
7. Teste: envie o formulário do site → no Neon, **Tables → quote_requests** deve mostrar seu pedido. O formulário também abre o WhatsApp com o resumo, então nenhum pedido se perde mesmo se o banco falhar.

## 4. Domínio grátis do GitHub Student Pack (15 min)
Só depois do @ do Instagram garantido, para os nomes combinarem.
1. education.github.com/pack → procure **Namecheap** (`.me` grátis por 1 ano + SSL) ou **.TECH** (1 ano) ou **Name.com** (extensões selecionadas).
2. Escolha o nome igual/mais perto do @ (ex.: @masf.eventos → `masfeventos.me`).
3. No carrinho: confira **R$ 0 / US$ 0**, desligue **auto-renew** e qualquer extra pago antes de confirmar.
4. Anote a data de vencimento na Central de Benefícios (alerta 24h antes da renovação).
5. Ligar no site: Cloudflare Pages → **Custom domains** → **Set up a custom domain** → digite o domínio → siga as instruções de DNS que ele mostrar (geralmente trocar os nameservers no Namecheap pelos do Cloudflare, ou criar o CNAME indicado). Pode levar de minutos a algumas horas para propagar.
6. Depois do primeiro cliente, considere registrar o `.com.br` pago — passa mais credibilidade no Brasil. O grátis é para começar sem custo.

## 5. Instagram — link na bio e primeiro post
1. Bio: link = endereço do site (pages.dev hoje, domínio quando propagar).
2. Primeiro post: use a arte e a legenda do kit entregue no chat. Poste você mesmo, pelo celular, e responda os comentários na primeira hora.
3. Não compre seguidores, não use bot, não siga dezenas de contas de uma vez: aquecimento é uso humano e gradual.

## Ajustes antes de divulgar forte
- Valores do simulador: edite `js/simulator.js` com seus custos reais (hoje são referência).
- Fotos reais de eventos substituem o painel tipográfico quando existirem.
- WhatsApp e e-mail já estão configurados: +55 35 99257-2312 e masf.eventos@gmail.com.
