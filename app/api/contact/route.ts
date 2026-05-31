import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// Server-side Zod validation schema matching the client
const contactRequestSchema = z.object({
  fullName: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  email: z.string().email("Correo electrónico no válido"),
  phone: z.string().min(10, "El número de teléfono debe tener al menos 10 dígitos"),
  investmentTier: z.enum(["tier-1", "tier-2", "tier-3"]),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate the incoming request payload
    const result = contactRequestSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, email, phone, investmentTier, message } = result.data;

    // Structure webhook payload for CRM/automation platforms (e.g. n8n or HubSpot)
    const webhookPayload = {
      submittedAt: new Date().toISOString(),
      leadSource: "Eagle Modular Concept Texas Landing Page",
      contactInfo: {
        fullName,
        email,
        phone,
      },
      qualification: {
        investmentTier,
        interest: "Modular Steel Framing Real Estate Texas",
      },
      messageDetail: message,
    };

    // Placeholders for webhook trigger
    const webhookUrl = process.env.MARTECH_WEBHOOK_URL;

    if (webhookUrl) {
      // Non-blocking trigger attempt
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(webhookPayload),
      }).catch((err) => {
        console.error("Failed to forward payload to CRM webhook:", err);
      });
    } else {
      console.log("Mock Webhook Payload (Set MARTECH_WEBHOOK_URL in production):", webhookPayload);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Información de contacto recibida y calificada exitosamente.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("API contact handler error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Ocurrió un error en el servidor al procesar la solicitud.",
      },
      { status: 500 }
    );
  }
}
