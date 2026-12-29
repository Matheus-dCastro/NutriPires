# NutriPires — Portfólio Dinâmico em Nutrição (Graduação)

Portfólio acadêmico e profissional desenvolvido para **graduanda em Nutrição**, feito em **React + TypeScript (Vite)**, hospedável gratuitamente no **GitHub Pages** e com gestão **100% dinâmica (CMS próprio)** via **Supabase** — incluindo banco de dados, **gestão de fotos e arquivos (Supabase Storage)** e autenticação restrita a **um único Gmail** via Google OAuth + RLS.

---

## Principais Funcionalidades

- **Identidade editorial & estética botânica**:
  - Retrato em moldura orgânica (arco), micro-badges flutuantes, barra de progresso da graduação, destaque itálico editorial (`*palavra*`), traços botânicos em SVG, textura sutil de papel editorial, animações de scroll reveal, skeleton loading e **menu mobile responsivo**.
- **Vitrine Profissional & Captação de Trabalhos**:
  - Seção dinâmica de **Serviços & Colaborações**, botão de **Download do Currículo (PDF)** e **Download de Materiais Educativos (PDF)** no Hero/Projetos.
  - Formulário de proposta integrado ao **WhatsApp** + caixa de entrada **Propostas** no `/admin`.
- **Autoridade Acadêmica & Prova Social**:
  - **Notas Científicas / Mini-Artigos** com modal de leitura e referências.
  - **Galeria de Vivências** (congressos, oficinas e bastidores) com lightbox e upload de fotos no `/admin`.
  - **Recomendações / Depoimentos** de professores, orientadores e supervisores de estágio.
- **Gestão de Pacientes (Tela Separada — Protótipo Local fora do deploy)**:
  - Tela independente acessível apenas localmente em **`/pacientes`** (`http://localhost:5174/pacientes`), totalmente separada do `/admin` do portfólio — removida automaticamente no build de produção (`npm run build` / GitHub Pages) e comentada em `supabase/schema.sql`. Dados ficam somente em memória (nunca no `localStorage`).
- **Gestão 100% Dinâmica (CMS integrado)**:
  - Edição de perfil, textos, links (Instagram, LinkedIn, Lattes, WhatsApp) e visibilidade das seções sem mexer no código nem fazer novo deploy.
  - CRUD completo de **Serviços**, **Projetos/Estágios**, **Trajetória Acadêmica** e **Áreas de Foco**.
- **Gestão de Fotos e Arquivos (Supabase Storage)**:
  - Upload direto de **Foto de Perfil** (`avatars/`), **Capa de Projetos** (`projects/`) e **Anexos/Cartilhas em PDF** (`materials/`) no bucket `portfolio-media` (limite de 5 MB, JPG/PNG/WebP/AVIF/PDF).
  - Aba **Mídia & Arquivos** no Painel CMS para visualizar, copiar URLs públicas e remover arquivos.
- **Segurança com Gmail Único (Google OAuth + RLS) e Rota Oculta `/admin`**:
  - Não existe nenhum botão ou link visível para a área administrativa no portfólio público — o acesso é feito exclusivamente digitando `/admin` na URL (ex.: `brunapires.com/admin`, `https://matheus-dcastro.github.io/NutriPires/admin` ou `http://localhost:5174/admin`), com suporte a fallback SPA via [`public/404.html`](public/404.html).
  - Autenticação via Google no Supabase Auth (PKCE) utilizando **`sessionStorage`** (nunca `localStorage`), garantindo que **nenhum token, sessão ou dado sensível** fique salvo no `localStorage`.
  - Trava dupla: validação no front-end (`VITE_ADMIN_EMAIL`) + trava real no PostgreSQL e no Storage via **Row Level Security (`public.is_admin()`)**, permitindo alterações apenas pelo Gmail autorizado.
- **Modo Preview / Demo Automático**:
  - Sem `.env.local`, o site roda imediatamente com dados realistas de demonstração e permite testar todo o Painel CMS (inclusive upload de fotos!) salvando localmente no navegador.

---

## Estrutura do Projeto

```text
NutriPires/
├── .github/workflows/deploy.yml   # Deploy automático no GitHub Pages
├── docs/PLANEJAMENTO.md           # Planejamento arquitetural completo
├── supabase/schema.sql            # Tabelas, Bucket Storage e políticas RLS (Gmail único)
├── .env.example                   # Modelo das variáveis de ambiente
└── src/
    ├── lib/supabase.ts            # Cliente Supabase + detecção automática Demo/Live
    ├── services/
    │   ├── portfolioService.ts    # Leitura/escrita do banco (Supabase ou LocalStorage)
    │   ├── storageService.ts      # Upload, listagem e exclusão de fotos/PDFs
    │   └── authService.ts         # Login Google OAuth + trava de Gmail único
    ├── hooks/                     # useAuth e usePortfolio
    ├── components/                # Seções públicas + Painel Admin CMS
    └── styles/                    # Design system botânico/editorial (CSS moderno)
```

---

## Como Rodar Localmente (Modo Preview)

```bash
npm install
npm run dev
```

Acesse a URL exibida no terminal (ex.: `http://localhost:5174/`).
Para testar a edição dinâmica e o upload de fotos sem configurar o Supabase ainda:
1. Acesse diretamente a rota oculta **`/admin`** no navegador (ex.: `http://localhost:5174/admin`).
2. Clique em **Testar Painel CMS em Modo Demo**.

---

## Como Conectar ao Supabase (Banco + Storage + Gmail Único)

1. **Criar projeto**: crie um projeto gratuito em [supabase.com](https://supabase.com).
2. **Criar tabelas, bucket de fotos e RLS**:
   - Abra o **SQL Editor** do Supabase.
   - Cole o conteúdo de [`supabase/schema.sql`](supabase/schema.sql).
   - Substitua `'SEU_EMAIL_AQUI@gmail.com'` pelo Gmail oficial da nutricionista e execute o script.
   - Isso cria automaticamente todas as tabelas, o bucket público `portfolio-media` e todas as políticas RLS (DB + Storage).
3. **Ativar Login com Google**:
   - No Google Cloud Console, crie um OAuth Client ID (Web Application) e configure a callback do Supabase (`https://<SEU-PROJETO>.supabase.co/auth/v1/callback`).
   - No Supabase, vá em **Authentication → Providers → Google**, ative o provedor e informe Client ID e Secret.
   - Em **Authentication → URL Configuration → Redirect URLs**, adicione:
     - `http://localhost:5173/admin`
     - `https://matheus-dcastro.github.io/NutriPires/admin`
     - *(Se usar domínio próprio)* `https://brunapires.com/admin`
4. **Configurar variáveis locais**:
   - Copie `.env.example` para `.env.local` e preencha:
     ```env
     VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
     VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica
     VITE_ADMIN_EMAIL=seuemail@gmail.com
     ```

---

## Deploy no GitHub Pages

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) já está pronto:
1. No repositório do GitHub, vá em **Settings → Secrets and variables → Actions** e adicione os secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_ADMIN_EMAIL`
2. Em **Settings → Pages**, selecione **Source: GitHub Actions**.
3. Faça `push` na branch `main` — o site será publicado automaticamente em `https://matheus-dcastro.github.io/NutriPires/`.

---

## Documentação Adicional

- Planejamento completo e decisões arquiteturais: [`docs/PLANEJAMENTO.md`](docs/PLANEJAMENTO.md)
