# NLW Heat — Mobile (`reactnative-evaluation`)

App mobile do NLW Heat (Rocketseat, DoWhile 2021): mural de mensagens em
tempo real, login com GitHub e envio de mensagem. Consome a API do projeto
irmão `nodejs-evaluation` — o endereço está fixo em `src/services/api.ts`
(`http://192.168.3.2:4000`, IP da rede local da época; ajuste para o IP da
sua máquina/servidor) e o socket.io no mesmo host.

## Stack

- Expo SDK 58 / React Native 0.88 / React 19 / TypeScript 5.9
- expo-auth-session + expo-web-browser (OAuth GitHub, scheme
  `nlw-heat-mobile`), AsyncStorage 2 (sessão)
- socket.io-client 4 (tempo real), axios 1
- moti 0.30 + react-native-reanimated 4/worklets (animação das mensagens)
- expo-linear-gradient, `@expo/vector-icons`, fonte Roboto,
  react-native-safe-area-context (insets)
- SVG via `react-native-svg-transformer` (`metro.config.js`)

## Como rodar

Pré-requisitos: Node.js atual (validado com Node 24), Expo Go ou emulador,
e a API (`nodejs-evaluation`) acessível no endereço de `src/services/api.ts`
(ajuste o IP; em aparelho físico não use `localhost`).

```bash
npm install
npm start          # QR code para o Expo Go
npm run android    # ou: npm run ios / npm run web
```

## Scripts

| Script | O que faz |
| --- | --- |
| `npm start` | Servidor de desenvolvimento do Expo |
| `npm run android` / `ios` / `web` | Inicia mirando a plataforma |
| `npm run typecheck` | `tsc --noEmit` |

## Estrutura

```
App.tsx                  # fontes, AuthProvider, Home
src/
  screens/Home/          # mural (MessageList + SignInBox/SendMessageForm)
  components/            # Header, Message (moti), MessageList, Button,
                         # SignInBox, SendMessageForm, UserPhoto
  hooks/auth.tsx         # AuthProvider/useAuth (OAuth GitHub + storage)
  services/api.ts        # axios (baseURL da API)
  theme/ utils/ assets/ @types/
app.json                 # nome/slug/scheme nlw-heat-mobile
```

## Status

Projeto de estudo, atualizado em 2026-12-21: Expo SDK 43 → 58
(RN 0.88, React 19, Reanimated 4, moti 0.30), `expo-app-loading` e
`expo-random` removidos, `AuthSession.startAsync` (removido) migrado para
`WebBrowser.openAuthSessionAsync` + `makeRedirectUri`,
`react-native-iphone-x-helper` substituído por insets do
safe-area-context. Validado com `npm run typecheck` e
`npx expo export --platform android`.
Lockfile: `package-lock.json` (npm); `yarn.lock`/`yarn-error.log` legados
removidos. Sem testes automatizados; login/mensagens dependem da API e do
app OAuth do GitHub configurado com o redirect do scheme.
