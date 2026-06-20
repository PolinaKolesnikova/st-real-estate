import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(
  process.env.RESEND_API_KEY
);

export async function POST(request: Request) {
  try {
    const {
      name,
      phone,
      email,
      message,
    } = await request.json();

    await resend.emails.send({
      from: "ST Недвижимость <onboarding@resend.dev>",
      to: "lead1_ct_nedvijimost@vladis.ru",
      subject: "Новая заявка с сайта ST Недвижимость",

      html: `
        <h2>Новая заявка с сайта</h2>

        <p><strong>Имя:</strong> ${name}</p>
        <p><strong>Телефон:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Сообщение:</strong></p>
        <p>${message}</p>
      `,
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}