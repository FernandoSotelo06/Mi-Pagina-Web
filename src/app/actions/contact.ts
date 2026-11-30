"use server";

export interface ContactActionState {
  status: "idle" | "success" | "error";
  message: {
    es: string;
    en: string;
  };
}

export async function submitContactAction(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const honeypot = String(formData.get("company") ?? "").trim();
  if (honeypot.length > 0) {
    return {
      status: "success",
      message: {
        es: "Mensaje recibido.",
        en: "Message received.",
      },
    };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    return {
      status: "error",
      message: {
        es: "Por favor ingresa tu nombre completo.",
        en: "Please enter your full name.",
      },
    };
  }

  if (!emailRegex.test(email)) {
    return {
      status: "error",
      message: {
        es: "Por favor ingresa un correo electrónico válido.",
        en: "Please enter a valid email address.",
      },
    };
  }

  if (message.length < 8) {
    return {
      status: "error",
      message: {
        es: "El mensaje debe tener al menos 8 caracteres.",
        en: "Message must be at least 8 characters long.",
      },
    };
  }

  // Hook point for Resend / Nodemailer / Webhook via process.env.RESEND_API_KEY
  return {
    status: "success",
    message: {
      es: "Gracias por escribir. Tu mensaje ha sido validado correctamente.",
      en: "Thanks for reaching out. Your message has been validated.",
    },
  };
}
