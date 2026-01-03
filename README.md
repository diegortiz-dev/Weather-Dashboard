# 🌤️ Weather Dashboard

Dashboard de previsão do tempo moderno e responsivo, construído com React, TypeScript e Tailwind CSS.

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite)

## ✨ Funcionalidades

- 🔍 **Busca por cidade** - Pesquise o clima de qualquer cidade do mundo
- 📍 **Geolocalização** - Obtenha o clima da sua localização atual
- 🌡️ **Dados completos** - Temperatura, sensação térmica, umidade, vento, pressão e visibilidade
- 📊 **Gráfico de previsão** - Visualize a temperatura dos próximos 5 dias
- 🌅 **Nascer/Pôr do sol** - Horários de nascer e pôr do sol
- 🌙 **Dark Mode** - Tema claro e escuro com detecção automática
- 📜 **Histórico de buscas** - Acesse rapidamente suas últimas pesquisas
- 💾 **Persistência** - Salva última cidade pesquisada no localStorage
- ⚡ **Loading Skeleton** - Feedback visual durante carregamento
- 📱 **Responsivo** - Funciona perfeitamente em desktop e mobile

## 🚀 Começando

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- API Key do [OpenWeatherMap](https://openweathermap.org/api) (gratuita)

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/weather-dashboard.git
cd weather-dashboard
```

2. Instale as dependências:
```bash
npm install
```

3. Crie um arquivo `.env` na raiz do projeto:
```env
VITE_WEATHER_API_KEY=sua_api_key_aqui
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

5. Acesse `http://localhost:5173` no navegador.

> ⚠️ **Nota:** API keys novas do OpenWeatherMap podem levar até 2 horas para ativar.

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── ForecastCards.tsx    # Cards de previsão dos próximos dias
│   ├── ForecastChart.tsx    # Gráfico de temperatura (Chart.js)
│   ├── SearchBar.tsx        # Barra de busca com histórico
│   ├── Skeleton.tsx         # Loading skeleton animado
│   ├── ThemeToggle.tsx      # Botão de toggle dark/light mode
│   └── WeatherCard.tsx      # Card principal com dados do clima
├── hooks/
│   ├── useGeolocation.ts    # Hook para obter localização
│   ├── useTheme.tsx         # Context e hook do tema
│   └── useWeather.ts        # Hook principal com lógica de busca
├── pages/
│   └── Home.tsx             # Página principal
├── services/
│   └── weatherApi.ts        # Chamadas à API OpenWeatherMap
├── types/
│   └── weather.ts           # Interfaces TypeScript
├── App.tsx
├── main.tsx
└── index.css
```

## 🛠️ Tecnologias

- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Tailwind CSS 3.4** - Estilização utility-first
- **Chart.js + react-chartjs-2** - Gráficos
- **Axios** - Cliente HTTP
- **OpenWeatherMap API** - Dados meteorológicos

## 📜 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Gera build de produção
npm run preview  # Preview do build de produção
npm run lint     # Executa ESLint
```

## 🎨 Customização

### Alterar cores do tema

Edite o arquivo `tailwind.config.js` para personalizar as cores:

```js
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',
      // adicione suas cores
    },
  },
}
```

### Adicionar novas funcionalidades

O hook `useWeather.ts` centraliza toda a lógica de busca. Para adicionar novos endpoints da API, edite `services/weatherApi.ts`.

## 📄 Licença

Este projeto está sob a licença MIT.

## 🙏 Créditos

- Dados meteorológicos: [OpenWeatherMap](https://openweathermap.org/)
- Ícones do clima: [OpenWeatherMap Icons](https://openweathermap.org/weather-conditions)
- Fonte: [Inter](https://fonts.google.com/specimen/Inter)
