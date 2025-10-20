# Sistema AutoProtecta - Documentação

## Visão Geral

O site da AutoProtecta foi transformado de uma landing page simples em um **site completo com área logável**, mantendo todo o design e estrutura original.

## Estrutura do Site

### Páginas Principais

1. **index.html** - Landing Page (Pública)
   - Página principal do site
   - Apresenta os serviços da AutoProtecta
   - Formulário de cotação em 4 etapas
   - Depoimentos e estatísticas
   - Link para "Área do Cliente" no header

2. **login.html** - Página de Login
   - Acesso à área exclusiva
   - Validação de credenciais
   - Opção "Lembrar-me"
   - Redirecionamento automático se já autenticado

3. **dashboard.html** - Área Protegida
   - Acessível apenas após login
   - Informações do usuário logado
   - Estatísticas e métricas
   - Ações rápidas
   - Atividades recentes
   - Botão de logout

## Sistema de Autenticação

### Arquivo: `js/auth.js`

Sistema completo de autenticação com as seguintes funcionalidades:

#### Credenciais de Teste

Para testar o sistema, use uma destas contas:

**Conta Admin:**
- Email: `admin@autoprotecta.com`
- Senha: `admin123`

**Conta Usuário:**
- Email: `usuario@teste.com`
- Senha: `123456`

#### Funcionalidades

- **Login**: Autenticação com email e senha
- **Logout**: Encerramento de sessão
- **Sessão Persistente**: Opção "Lembrar-me" mantém login ativo
- **Proteção de Rotas**: Páginas protegidas redirecionam para login
- **Expiração Automática**: Sessão expira após 24 horas
- **Renovação de Sessão**: Atualiza tempo de expiração com interação do usuário

### Métodos Principais

```javascript
// Fazer login
Auth.login(email, password, remember)

// Fazer logout
Auth.logout()

// Verificar se está autenticado
Auth.isAuthenticated()

// Obter dados do usuário
Auth.getUser()

// Proteger uma página
Auth.requireAuth()

// Redirecionar se autenticado
Auth.redirectIfAuthenticated()
```

## Design System

O site mantém **100% do design original** da AutoProtecta:

### Cores

- **Smoky Black** (#0C0C0C): Cor principal, backgrounds escuros
- **Orioles Orange** (#FB4516): CTAs, highlights, elementos de ação
- **Platinum** (#E2E2E2): Backgrounds claros, textos secundários

### Tipografia

- **Font Family**: Satoshi (Google Fonts)
- **Pesos**: 300 (light), 400 (regular), 500 (medium), 700 (bold), 900 (black)

### Componentes

Todos os componentes mantêm a identidade visual:
- Botões com cor laranja
- Cards com sombras e bordas arredondadas
- Formulários com validação
- Navegação responsiva
- Animações suaves

## Navegação

### Fluxo de Navegação

```
Landing Page (index.html)
    ↓
    ├─→ "Área do Cliente" → Login (login.html)
    │                           ↓
    │                       Dashboard (dashboard.html)
    │                           ↓
    │                       "Sair" → Login
    │
    └─→ "Site Público" (no dashboard) → Landing Page
```

### Menu Principal (Landing Page)

- Sobre
- Benefícios
- Cotação
- Contato
- **Área do Cliente** ← NOVO

## Responsividade

Todas as páginas são 100% responsivas:

- **Desktop**: > 1024px
- **Tablet**: 640px - 1024px
- **Mobile**: < 640px

## Integrações Futuras

O sistema está preparado para integração com backend real:

### Próximos Passos

1. **API de Autenticação**
   - Substituir `Auth.demoUsers` por chamadas de API
   - Implementar tokens JWT
   - Adicionar autenticação de dois fatores

2. **Banco de Dados**
   - Armazenar usuários
   - Salvar cotações
   - Histórico de atividades

3. **Funcionalidades do Dashboard**
   - Visualizar cotações do usuário
   - Gerenciar apólices
   - Atualizar perfil
   - Centro de notificações
   - Chat de suporte

4. **Recuperação de Senha**
   - Implementar "Esqueceu a senha?"
   - Envio de email de recuperação
   - Reset de senha

5. **Registro de Novos Usuários**
   - Criar página de cadastro
   - Validação de dados
   - Envio de email de confirmação

## Segurança

### Implementado

✅ Proteção de rotas
✅ Validação de sessão
✅ Expiração de sessão
✅ Redirecionamentos automáticos
✅ Armazenamento seguro no navegador

### A Implementar (Produção)

⚠️ HTTPS obrigatório
⚠️ Tokens JWT com refresh
⚠️ Validação de CSRF
⚠️ Rate limiting
⚠️ Criptografia de senhas (backend)
⚠️ Logs de auditoria

## Como Usar

### Desenvolvimento Local

1. Clone o repositório
2. Abra `index.html` em um navegador
3. Navegue até "Área do Cliente"
4. Use as credenciais de teste para fazer login
5. Explore o dashboard

### Deploy

O site é estático e pode ser hospedado em:
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Qualquer servidor web

**Nota**: Para usar autenticação real em produção, será necessário implementar um backend.

## Estrutura de Arquivos

```
/
├── index.html              # Landing page principal
├── login.html              # Página de login
├── dashboard.html          # Área protegida
├── css/
│   ├── autoprotecta-identity.css  # Design system
│   └── form-steps.css             # Formulário multi-etapas
├── js/
│   ├── script.js           # Scripts da landing page
│   └── auth.js             # Sistema de autenticação
├── images/
│   └── ...                 # Logos e imagens
└── README-SISTEMA.md       # Esta documentação
```

## Suporte

Para dúvidas ou problemas:
1. Verifique se as credenciais de teste estão corretas
2. Limpe o cache do navegador (localStorage/sessionStorage)
3. Verifique o console do navegador para erros
4. Certifique-se de que JavaScript está habilitado

---

**Desenvolvido com**: HTML5, CSS3, JavaScript (ES6+)
**Compatibilidade**: Todos os navegadores modernos
**Versão**: 1.0.0
