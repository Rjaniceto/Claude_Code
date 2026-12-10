"use client";

import type { ContactFormData, ContactFieldError } from "@/components/types";
import { useFormStatus } from "react-dom";
import { useState } from "react";

interface ContactFormProps {
  action: (data: ContactFormData) => void | Promise<void>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="inline-flex items-center justify-center rounded-lg bg-foreground px-8 py-3 text-sm font-semibold text-background shadow hover:bg-foreground/90 transition disabled:opacity-70 disabled:cursor-not-allowed"
    >
      {pending ? "Enviando..." : "Enviar mensagem"}
    </button>
  );
}

export default function ContactForm({ action }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFieldError>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const validate = (): boolean => {
    const nextErrors: ContactFieldError = {};

    if (!formData.name.trim()) {
      nextErrors.name = "O nome é obrigatório.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "O e-mail é obrigatório.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Informe um e-mail válido.";
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = "O telefone é obrigatório.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "A mensagem é obrigatória.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (key: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof ContactFieldError]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof ContactFieldError];
        return next;
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setSubmitStatus("idle");

    try {
      await action(formData);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setSubmitStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md" noValidate>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground">
          Nome
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
            errors.name ? "border-red-500" : "border-foreground/20"
          }`}
        />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
            errors.email ? "border-red-500" : "border-foreground/20"
          }`}
        />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-foreground">
          Telefone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          value={formData.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
            errors.phone ? "border-red-500" : "border-foreground/20"
          }`}
        />
        {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground">
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
            errors.message ? "border-red-500" : "border-foreground/20"
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>

      <SubmitButton />

      {submitStatus === "success" && (
        <p className="text-sm text-green-600">
          Mensagem enviada com sucesso! Entraremos em contato em breve.
        </p>
      )}

      {submitStatus === "error" && (
        <p className="text-sm text-red-600">
          Não foi possível enviar a mensagem. Tente novamente mais tarde.
        </p>
      )}
    </form>
  );
}
