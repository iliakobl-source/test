export async function onRequestPost({ request }) {
  // URL до твоего n8n webhooks. Замени на свой реальный адрес!
const n8nWebhookUrl = 'https://34.9.36.11/webhook/telegram-bot';

  // Переслать запрос в n8n
  const n8nResponse = await fetch(n8nWebhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': request.headers.get('Content-Type') || 'application/json' },
    body: await request.text(),
  });

  return new Response(await n8nResponse.text(), {
    status: n8nResponse.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
