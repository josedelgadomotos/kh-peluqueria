import { Resend } from 'resend';
import { formatDateLong, formatTime, formatPrice } from './utils';

type Payload = {
  to: string;
  customerName: string;
  serviceName: string;
  startAt: Date;
  priceFrom: number;
  durationMin: number;
};

export async function sendBookingEmails(p: Payload) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('[email] RESEND_API_KEY no configurada — saltando envío');
    return;
  }
  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM || 'KH Peluquería <onboarding@resend.dev>';
  const businessEmail = process.env.BUSINESS_EMAIL;

  const date = formatDateLong(p.startAt);
  const time = formatTime(p.startAt);

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;padding:32px;color:#1a1a1a">
      <h1 style="font-size:22px;margin:0 0 8px">Reserva confirmada ✨</h1>
      <p style="color:#6b6b6b;margin:0 0 24px">Hola ${p.customerName}, tenemos tu cita reservada.</p>
      <table style="width:100%;border-collapse:collapse;background:#FAF7F2;border-radius:12px;padding:20px">
        <tr><td style="padding:8px 16px;color:#6b6b6b">Servicio</td><td style="padding:8px 16px;text-align:right"><b>${p.serviceName}</b></td></tr>
        <tr><td style="padding:8px 16px;color:#6b6b6b">Fecha</td><td style="padding:8px 16px;text-align:right"><b>${date}</b></td></tr>
        <tr><td style="padding:8px 16px;color:#6b6b6b">Hora</td><td style="padding:8px 16px;text-align:right"><b>${time}</b></td></tr>
        <tr><td style="padding:8px 16px;color:#6b6b6b">Duración</td><td style="padding:8px 16px;text-align:right">${p.durationMin} min</td></tr>
        <tr><td style="padding:8px 16px;color:#6b6b6b">Precio desde</td><td style="padding:8px 16px;text-align:right">${formatPrice(p.priceFrom)}</td></tr>
      </table>
      <p style="margin:24px 0 8px"><b>Dirección:</b> C. de Cáceres 48, Arganzuela, Madrid</p>
      <p style="margin:0 0 8px"><b>Teléfono:</b> 638 93 74 41</p>
      <p style="color:#6b6b6b;font-size:13px;margin-top:24px">Si necesitas cambiar la cita, llámanos o escríbenos por WhatsApp.</p>
    </div>`;

  const tasks: Promise<unknown>[] = [
    resend.emails.send({
      from,
      to: p.to,
      subject: 'Tu cita en KH Peluquería Canina',
      html
    })
  ];

  if (businessEmail) {
    tasks.push(
      resend.emails.send({
        from,
        to: businessEmail,
        subject: `Nueva reserva: ${p.serviceName} — ${date} ${time}`,
        html: `<p><b>${p.customerName}</b> ha reservado <b>${p.serviceName}</b> el <b>${date} a las ${time}</b>.</p>`
      })
    );
  }

  try {
    await Promise.all(tasks);
  } catch (e) {
    console.error('[email] error', e);
  }
}
