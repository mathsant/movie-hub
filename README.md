<h1 align="center">🎬 MovieHub</h1>

<p align="center">
  App mobile de catálogo de filmes com autenticação, busca em tempo real e favoritos persistidos.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Expo_SDK_54-000020?style=for-the-badge&logo=expo&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/NativeWind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Zustand-FF6B35?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" />
</p>

---

## 📱 Sobre o projeto

**MovieHub** é um aplicativo mobile desenvolvido com **React Native + Expo** que consome a [API do TMDB](https://www.themoviedb.org/) para exibir filmes populares e em alta, permitir buscas e gerenciar favoritos.

O projeto foi construído para demonstrar domínio do ecossistema React Native em um cenário próximo ao mundo real, com foco em:

- Arquitetura modular e escalável
- Gerenciamento de estado global eficiente
- Cache e sincronização de dados assíncronos
- Validação de formulários tipada
- Persistência de dados local
- Navegação com autenticação condicional

---

## ✨ Funcionalidades

| Feature | Descrição |
|---|---|
| 🔐 **Autenticação** | Fluxo completo de Login e Cadastro com validação |
| 🏠 **Home** | Seções de filmes populares e em alta da semana |
| 🔍 **Busca** | Pesquisa em tempo real com mínimo de 3 caracteres |
| 🎬 **Detalhes** | Sinopse, gêneros, duração, nota e elenco completo |
| ❤️ **Favoritos** | Adicionar/remover favoritos com persistência entre sessões |
| 👤 **Perfil** | Dados do usuário, estatísticas e logout |

---

## 🛠️ Stack tecnológica

| Tecnologia | Uso | Decisão |
|---|---|---|
| **React Native + Expo SDK 54** | Base do app | Produtividade máxima com acesso a APIs nativas; Nova Arquitetura habilitada |
| **TypeScript (strict)** | Linguagem | Tipagem estática elimina bugs em tempo de compilação e melhora DX |
| **React Navigation v7** | Navegação | Padrão da comunidade; Auth Stack + Bottom Tabs + Stack Modal |
| **NativeWind v4** | Estilização | Tailwind CSS para mobile — consistência de design com alta produtividade |
| **TanStack Query v5** | Dados assíncronos | Cache automático, background refetch e estados de loading/error out of the box |
| **Axios** | HTTP Client | Interceptors centralizados para autenticação e configuração de headers |
| **Zustand v5** | Estado global | Solução minimalista e sem boilerplate para auth e favoritos |
| **React Hook Form + Zod** | Formulários | Validação tipada e sem re-renders desnecessários |
| **AsyncStorage** | Persistência local | Favoritos persistem entre sessões sem backend |
| **Ionicons** | Ícones | Ícones nativos consistentes com o padrão iOS/Android |

---

## 🏗️ Arquitetura

```
src/
├── components/          # Componentes reutilizáveis
│   ├── MovieCard.tsx    # Card com poster, título e nota
│   └── TextInput.tsx    # Input com estado de erro e foco
│
├── screens/
│   ├── auth/
│   │   ├── LoginScreen.tsx
│   │   └── RegisterScreen.tsx
│   └── app/
│       ├── HomeScreen.tsx
│       ├── SearchScreen.tsx
│       ├── MovieDetailScreen.tsx
│       ├── FavoritesScreen.tsx
│       └── ProfileScreen.tsx
│
├── navigation/
│   ├── RootNavigator.tsx    # Roteamento condicional por autenticação
│   ├── AuthNavigator.tsx    # Stack: Login → Cadastro
│   └── AppNavigator.tsx     # Bottom Tabs + Modal de detalhe
│
├── hooks/
│   └── useMovies.ts         # Hooks React Query para a TMDB API
│
├── services/
│   ├── api.ts               # Instância Axios com headers do TMDB
│   └── movieService.ts      # Funções de acesso à API
│
├── store/
│   ├── authStore.ts         # Estado de autenticação (Zustand)
│   └── favoritesStore.ts    # Favoritos com persistência (Zustand + AsyncStorage)
│
└── types/
    ├── movie.types.ts       # Movie, Genre, CastMember, etc.
    └── auth.types.ts        # LoginFormData, RegisterFormData
```

### Fluxo de navegação

```
RootNavigator
├── [não autenticado] → AuthNavigator
│   ├── LoginScreen
│   └── RegisterScreen
│
└── [autenticado] → AppNavigator
    ├── Tabs
    │   ├── HomeScreen
    │   ├── SearchScreen
    │   ├── FavoritesScreen
    │   └── ProfileScreen
    └── MovieDetailScreen (modal)
```

---

## 📡 API — TMDB

O app consome a [TMDB API v3](https://developer.themoviedb.org/docs) com autenticação via Bearer Token.

| Endpoint | Uso |
|---|---|
| `GET /trending/movie/week` | Filmes em alta na semana |
| `GET /movie/popular` | Filmes populares com paginação |
| `GET /movie/{id}` | Detalhes completos do filme |
| `GET /movie/{id}/credits` | Elenco e equipe |
| `GET /search/movie` | Busca por título |

- Idioma padrão: **pt-BR**
- Imagens: `https://image.tmdb.org/t/p/{width}{poster_path}`

---

## 🚀 Como rodar o projeto

### Pré-requisitos

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- Conta e token de acesso no [TMDB](https://www.themoviedb.org/settings/api)
- Expo Go no celular **ou** emulador iOS/Android

### Instalação

```bash
# Clone o repositório
git clone https://github.com/mathsant/moviehub.git
cd moviehub

# Instale as dependências
npm install

# Crie o arquivo de variáveis de ambiente
cp .env.example .env
```

Preencha o `.env` com seu token do TMDB:

```env
EXPO_PUBLIC_TMDB_TOKEN=seu_bearer_token_aqui
```

### Executando

```bash
npx expo start
```

| Plataforma | Comando |
|---|---|
| iOS | Pressione `i` no terminal ou escaneie o QR com o Expo Go |
| Android | Pressione `a` no terminal ou escaneie o QR com o Expo Go |
| Web | Pressione `w` no terminal |

### Credenciais de teste

```
E-mail: teste@email.com
Senha:  123456
```

---

## 📋 Roadmap

- [ ] Integração com backend real de autenticação (JWT)
- [ ] Paginação infinita na Home e Busca
- [ ] Tela de avaliações e reviews
- [ ] Modo escuro / claro configurável
- [ ] Testes unitários e de integração com Jest + Testing Library
- [ ] CI/CD com GitHub Actions

---

## 👨‍💻 Autor

Desenvolvido por **Matheus Silva**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/matheussilva-/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mathsant)
