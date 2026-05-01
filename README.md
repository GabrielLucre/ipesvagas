# Parque dos Ipês Orinhos - Sistema de Gerenciamento de Vagas

Sistema online para moradores visualizarem e gerenciarem vagas de estacionamento do condomínio Parque dos Ipês Orinhos.

## Stack

| Categoria | Tecnologia |
|------------|-------------|
| Frontend | React + Vite |
| Deploy | Vercel |
| Banco | Firebase Firestore |
| Auth | Firebase Auth (Google + Email Mágico) |
| Estilização | Tailwind CSS |

## Funcionalidades

- Visualização de vagas no mapa interativo (3 blocos, ~300 vagas)
- Registro de vaga pelo morador autenticado
- Status das vagas: livre, disponível, indisponível, aluguel
- Busca de vagas por número, bloco ou apartamento
- Login com Google ou link mágico por email

## Estrutura do Projeto

```
src/
├── components/
│   ├── common/       # SpotModal, Footer, ToastProvider
│   ├── map/          # Mapa das vagas
│   ├── search/       # Busca de vagas
│   └── sidebar/      # Filtros
├── contexts/         # AuthContext
├── hooks/           # useVagas, useDebounce
├── lib/             # Firebase config
├── pages/           # Home
└── utils/           # Geração das vagas
```

## Variáveis de Ambiente

Crie um arquivo `.env` com:

```env
VITE_FIREBASE_API_KEY=sua_api_key
VITE_FIREBASE_AUTH_DOMAIN=seu_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu_project_id
VITE_FIREBASE_STORAGE_BUCKET=seu_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
VITE_FIREBASE_APP_ID=seu_app_id
```

## Desenvolvimento

```bash
# Instalar dependências
npm install

# Iniciar servidor dev
npm run dev
```

Abra `http://localhost:5173` no seu navegador.

## Build

```bash
npm run build
```

O build será deployado automaticamente para Vercel via Git.

## Estrutura das Vagas

- Bloco 1, 2, 3
- ~100 vagas por bloco
- Nomenclatura: vaga-1 a vaga-300

## License

MIT License
