# Planejamento Arquitetural — Portfólio NutriPires

## 1. Visão Geral do Projeto
Portfólio acadêmico e profissional para **graduanda em Nutrição**, desenvolvido em **React + TypeScript (Vite)**, hospedado gratuitamente no **GitHub Pages**, com conteúdo **100% dinâmico (não determinístico / gerenciável via CMS próprio)** consumindo **Supabase** e autenticado exclusivamente via **Google OAuth (Gmail único autorizado)**.

---

## 2. Objetivos Principais
- **Identidade adequada à graduação**: Valorizar formação acadêmica, estágios supervisionados, iniciação científica, monitorias, projetos de extensão, eventos/congressos e materiais educativos (sem expor CRN ou promessas de consulta clínica autônoma antes da formatura).
- **Gestão não determinística (CMS Dinâmico)**: Textos, bio, semestre atual, áreas de interesse, experiências acadêmicas, projetos, links de redes/Lattes e até a visibilidade/ordem das seções vêm do banco de dados (Supabase), sem necessidade de mexer no código ou fazer novo deploy para atualizar o portfólio.
- **Segurança de acesso com Gmail único**:
  - Login via **Google OAuth** gerenciado pelo **Supabase Auth**.
  - Validação visual no front-end (`VITE_ADMIN_EMAIL`) + **validação real no banco via RLS (Row Level Security)** no PostgreSQL do Supabase, permitindo `INSERT`, `UPDATE` e `DELETE` **apenas** quando `auth.jwt() ->> 'email' = 'EMAIL_DA_NUTRI@gmail.com'`.
  - Visitantes públicos têm permissão somente de `SELECT` nos conteúdos publicados.
- **Hospedagem estática no GitHub Pages**:
  - Build estático com Vite (`base: '/NutriPires/'`).
  - Workflow pronto de GitHub Actions para deploy automático a cada push na `main`.

---

## 3. Stack Tecnológica
| Camada | Tecnologia | Motivo |
| :--- | :--- | :--- |
| **Front-end** | React 19 + TypeScript + Vite | Tipagem forte, componentização limpa e build ultrarrápido |
| **Estilização** | CSS Moderno (Custom Properties, Grid, `clamp()`, `<dialog>`) | Zero overhead, identidade visual editorial/botânica sob medida e alta performance |
| **Ícones** | `lucide-react` | Ícones leves, consistentes e acessíveis |
| **Backend as a Service** | Supabase (PostgreSQL + Auth + Storage) | Banco relacional, RLS nativa, OAuth com Google e upload futuro de imagens/PDFs |
| **Hospedagem** | GitHub Pages + GitHub Actions | Gratuito, versionado no Git e deploy contínuo |

---

## 4. Modelagem de Dados (Supabase / PostgreSQL)
O schema completo já está pronto em [`supabase/schema.sql`](../supabase/schema.sql):

1. **`site_profile`** *(registro único `id = 1`)*
   - Nome completo, nome de marca (`NutriPires`), título/semestre atual, headline, bio resumida, bio completa, foto/avatar URL, cidade/universidade, disponibilidade para estágios/projetos, email de contato, WhatsApp, Instagram, LinkedIn, Currículo Lattes, e configuração dinâmica de seções (`sections_config` em JSONB).
2. **`academic_items`** *(formação, monitorias, iniciação científica, cursos e congressos)*
   - `id`, `kind` (`graduacao` | `iniciacao` | `monitoria` | `curso` | `evento`), `title`, `institution`, `period`, `description`, `highlights` (text[]), `sort_order`, `is_published`.
3. **`portfolio_projects`** *(estágios, projetos de extensão, pesquisa, materiais educativos)*
   - `id`, `category` (`estagio` | `pesquisa` | `extensao` | `material`), `title`, `subtitle`, `institution`, `period`, `summary`, `details`, `tags` (text[]), `cover_url`, `external_url`, `featured`, `sort_order`, `is_published`.
4. **`interest_areas`** *(áreas de interesse e competências em Nutrição)*
   - `id`, `title`, `description`, `icon`, `sort_order`, `is_published`.

### Estratégia de Segurança (RLS — Gmail Único)
- **Leitura pública (`SELECT`)**: liberada para `anon` e `authenticated` onde `is_published = true` (e `site_profile` público).
- **Escrita (`INSERT`, `UPDATE`, `DELETE`)**: permitida **exclusivamente** para usuários autenticados cuja claim `auth.jwt() ->> 'email'` coincida com o e-mail Gmail configurado na função `public.is_admin()`.
- Mesmo que qualquer outra pessoa tente logar com outro Gmail, o front-end recusa o acesso ao painel e o Supabase bloqueia qualquer mutação no banco.

---

## 5. Arquitetura de Pastas do Front-end
```text
NutriPires/
├── .github/workflows/deploy.yml   # Deploy automático no GitHub Pages
├── docs/PLANEJAMENTO.md           # Este documento
├── supabase/schema.sql            # Tabelas, RLS (Gmail único) e seed inicial
├── .env.example                   # Variáveis do Supabase + Gmail autorizado
├── src/
│   ├── types/portfolio.ts         # Contratos TypeScript de todo o domínio
│   ├── lib/supabase.ts            # Cliente Supabase + detecção automática de modo Demo/Live
│   ├── data/mockPortfolio.ts      # Dados iniciais realistas (fallback quando sem .env)
│   ├── services/
│   │   ├── portfolioService.ts    # Camada única de leitura/escrita (Supabase ou LocalStorage Demo)
│   │   └── authService.ts         # Login Google OAuth + checagem de Gmail único
│   ├── hooks/
│   │   ├── usePortfolio.ts        # Estado global reativo dos dados do portfólio
│   │   └── useAuth.ts             # Estado de sessão Google / Admin
│   ├── components/
│   │   ├── Navbar.tsx             # Navegação limpa + status Admin
│   │   ├── Hero.tsx               # Apresentação editorial da graduanda
│   │   ├── AboutSection.tsx       # Sobre mim + Áreas de Interesse
│   │   ├── AcademicTimeline.tsx   # Trajetória acadêmica dinâmica
│   │   ├── ProjectsSection.tsx    # Grid filtrável + modal nativo <dialog> de detalhes
│   │   ├── ContactSection.tsx     # Canais de contato + aviso ético acadêmico
│   │   ├── Footer.tsx             # Rodapé + botão discreto "Área Administrativa"
│   │   └── admin/
│   │       ├── AdminLoginModal.tsx # Tela de login Gmail único (Supabase OAuth / Demo)
│   │       └── AdminPanel.tsx      # Painel CMS para editar perfil, projetos, formação e seções
│   ├── styles/
│   │   ├── tokens.css             # Paleta botânica/editorial, tipografia e espaçamentos
│   │   └── global.css             # Layout responsivo, acessibilidade e animações suaves
│   ├── App.tsx
│   └── main.tsx
```

---

## 6. Roadmap de Execução

### Fase 1 — Planejamento e Estrutura Base *(Atual)*
- [x] Definição da arquitetura, modelagem de dados e política RLS de Gmail único.
- [x] Estruturação do projeto React + TypeScript + Vite preparado para GitHub Pages.

### Fase 2 — Front-end Completo + Camada Supabase Pronta *(Atual)*
- [x] Interface pública responsiva e editorial para graduanda em Nutrição.
- [x] Modo Demo inteligente (funciona imediatamente sem credenciais, salvando edições no `localStorage`).
- [x] Painel Admin CMS funcional com simulação de login e estrutura pronta para `signInWithOAuth({ provider: 'google' })`.
- [x] Serviços tipados já conectados à API do `@supabase/supabase-js`.

### Fase 3 — Integração Real com Supabase *(Próximo passo do usuário)*
- [ ] Criar projeto gratuito no [Supabase](https://supabase.com).
- [ ] Executar `supabase/schema.sql` substituindo o placeholder pelo Gmail oficial.
- [ ] Configurar **Google OAuth** no Google Cloud Console + Supabase Auth (adicionando a URL do GitHub Pages nas *Redirect URLs*).
- [ ] Preencher `.env` (local) e **Repository Secrets** no GitHub (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_ADMIN_EMAIL`).
- [ ] (Opcional) Configurar Supabase Storage bucket público `portfolio-media` para upload direto de foto de perfil e capas de projetos.
