## Remind Med Cron (Backend)

Backend simples em Node.js (ESM) com Express, Firestore e WhatsApp Cloud API para enviar lembretes de medicamentos.

### Requisitos
- Node.js 18+
- Firebase Firestore (free tier)
- WhatsApp Cloud API (token)
- Vercel (deploy) e cron-job.org para agendamento

### Instalação
1. Clone o repo e instale dependências:
```bash
npm install
```
2. Copie `.env.example` para `.env` e preencha as variáveis.

### Execução local
```bash
npm run dev
```
Servidor em `http://localhost:3000`.

### Endpoints
- `POST /add-remedio` body: `{ "nome": "Dipirona", "horarios": ["08:00", "20:00"] }`
- `POST /add-destinatario` body: `{ "nome": "João", "telefone": "+5511999999999" }`
- `GET /check-lembretes` verifica horários (±5 min) e envia mensagens.

### Estrutura do Firestore
```
/destinatarios/{id}
  nome: string
  telefone: string
/remedios/{id}
  nome: string
  horarios: string[]
```

### WhatsApp Cloud API
- Defina `WHATSAPP_TOKEN` e `WHATSAPP_PHONE_NUMBER_ID` no `.env`.
- Envio em `services/whatsapp.js` via `https://graph.facebook.com/v17.0/{phone_number_id}/messages`.

### Deploy (Vercel)
- As rotas estão em `api/` como serverless functions.
- Configure as variáveis de ambiente no projeto Vercel.

### Agendamento
- No cron-job.org crie um job para `GET https://<seu-deploy.vercel.app>/api/check-lembretes` a cada 5 minutos.


