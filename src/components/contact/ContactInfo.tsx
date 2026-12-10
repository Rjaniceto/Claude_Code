interface ContactInfoProps {
  phone: string;
  email: string;
  hours: string;
}

export default function ContactInfo({
  phone,
  email,
  hours,
}: ContactInfoProps) {
  return (
    <div className="flex items-center gap-4 text-foreground/60">
      <span>📞 {phone}</span>
      <span>✉️ {email}</span>
      <span>🕒 {hours}</span>
    </div>
  );
}
