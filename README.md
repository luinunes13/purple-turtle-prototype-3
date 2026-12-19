# Purple Turtle · Protótipo 3

Protótipo interativo para iPhone do app Purple Turtle, feito em React a partir do arquivo do Figma
**Luisa-Nunes_High-Fidelity**, página **3_Prototype 3**.

Versão publicada: https://claude.ai/artifact/WoBuuDgU8cdJoxBuLPfBUv

## Como rodar no computador

Precisa do [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install
npm run dev
```

Depois abra o endereço que aparecer (normalmente http://localhost:5173). Num navegador de computador,
o app aparece numa moldura de iPhone (393 × 852).

Para testar no iPhone, na mesma rede Wi-Fi:

```bash
npm run dev -- --host
```

## Como gerar a versão para publicar

```bash
npm run build:artifact
```

Isso cria um único arquivo, `artifact/purple-turtle-3.html`, com tudo dentro (código, estilos e
imagens). É esse arquivo que fica publicado no link acima. Ele usa a navegação "em memória" e
encolhe cada tela para caber inteira na tela do aparelho, sem rolagem.

## Telas

| Figma | Rota | Arquivo |
|---|---|---|
| 1_Home_Dashboard + tour (Onboarding Step 1–7) | `/` | `src/screens/Home.jsx`, `src/components/Tour.jsx` |
| 3a I paid extra on my mortgage | `/record-overpayment` | `src/screens/RecordOverpayment.jsx` |
| 3b Payment recorded | `/payment-recorded` | `src/screens/OverpaymentConfirmed.jsx` |
| 3c How this was calculated | `/calculation` | `src/screens/CalculationBreakdown.jsx` |
| 4a Add to My Pot | `/add-to-pot` | `src/screens/AddToPot.jsx` |
| 4b Added to Pot | `/added-to-pot` | `src/screens/AddedToPot.jsx` |
| 4c Full Pot Summary | `/pot` | `src/screens/PotSummary.jsx` |
| 5 See how your Pot could help | `/pot-could-help` | `src/screens/PotCouldHelp.jsx` |
| 6a Monthly scenario | `/monthly` | `src/screens/MonthlyScenario.jsx` |
| 6b Recorded in your plan | `/monthly-plan-set` | `src/screens/MonthlyPlanSet.jsx` |
| 6c Tela de bloqueio | `/lock-screen` | `src/screens/LockScreen.jsx` |
| Notificações (pelo sino; sem frame no Figma) | `/notifications` | `src/screens/Notifications.jsx` |
| 7 FAQ | `/faq` | `src/screens/Faq.jsx` |
| Earn / Profile (sem design ainda) | `/earn`, `/profile` | `src/screens/Placeholder.jsx` |

## Onde mudar as coisas

- **Números de exemplo** (principal, Pot, datas, juros): `src/data.js`
- **Cores e estilos gerais**: `src/index.css`
- **Cálculo do Monthly scenario e do gráfico** (6a): `src/scenario.js`
- **Saldo do Pot e plano mensal compartilhados entre as telas**: `src/potStore.jsx`
  (guardados só enquanto a aba do navegador estiver aberta)
- **Textos e posições dos 7 passos do tour**: `TOUR_STEPS` em `src/screens/Home.jsx`
- **Textos das notificações**: `src/notifications.js`
- **QR code do link publicado**: pasta `qr/`
