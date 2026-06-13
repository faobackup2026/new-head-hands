# ⚙️ Guia de Configuração - Hands & Head

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto frontend:

```env
# API Configuration
VITE_API_URL=http://localhost:8000
VITE_API_TIMEOUT=30000

# Authentication
VITE_AUTH_PROVIDER=github
VITE_GITHUB_CLIENT_ID=your_client_id

# Features
VITE_ENABLE_TELEMETRY=true
VITE_DEBUG_MODE=false

# Cloudflare (optional)
VITE_CLOUDFLARE_PROJECT=hands-and-head
```

## Configuração da API

### Backend Connection

```typescript
// src/api/config.ts
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL,
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000'),
  headers: {
    'Content-Type': 'application/json',
  },
};
```

### GitHub Integration

1. Crie um OAuth App no GitHub
2. Configure o `GITHUB_CLIENT_ID` nas variáveis de ambiente
3. Adicione a URL de callback: `http://localhost:5173/auth/callback`

## Personalização

### Branding

Coloque seus arquivos de logo em `src/assets/branding/`:

```
src/assets/branding/
├── logo.svg          # Logo principal
├── logo-dark.svg     # Logo para tema escuro
└── favicon.ico       # Favicon
```

### Cores do Tema

Edite `tailwind.config.js`:

```javascript
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#10B981',
        accent: '#F59E0B',
      },
    },
  },
  plugins: [],
};
```

## Internacionalização (i18n)

### Idiomas Disponíveis

- 🇺🇸 English (en)
- 🇧🇷 Português (pt)
- 🇪🇸 Español (es)
- 🇫🇷 Français (fr)
- 🇩🇪 Deutsch (de)
- 🇨🇳 中文 (zh)
- 🇯🇵 日本語 (ja)
- 🇰🇷 한국어 (ko)
- 🇷🇺 Русский (ru)
- 🇸🇦 العربية (ar)

### Adicionar Novo Idioma

1. Crie o arquivo em `src/locales/xx.json`
2. Registre no `src/locales/index.ts`

## Deployment

### Cloudflare Pages

1. Conecte o repositório ao Cloudflare Pages
2. Configure o build:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. Adicione as variáveis de ambiente necessárias

### Variáveis de Produção

```env
VITE_API_URL=https://api.handsandhead.com
VITE_ENABLE_TELEMETRY=false
VITE_DEBUG_MODE=false
```

## Segurança

- Nunca commite arquivos `.env` no controle de versão
- Use segredos do repositório para variáveis sensíveis
- Habilite 2FA na conta Cloudflare
- Revise permissões de OAuth regularmente
