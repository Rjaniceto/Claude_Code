"use server";

import type { ContactFormData } from "@/components/types";

export async function submitContact(data: ContactFormData): Promise<void> {
  // Aqui você integraria com um serviço de e-mail, CRM, banco de dados, etc.
  // Exemplo: await emailService.send({ ... });
  console.log("Contato recebido pelo servidor:", data);
  return Promise.resolve();
}
