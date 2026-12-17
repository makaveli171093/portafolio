import type { CompanyInfo } from '../types/site';

export function buildWhatsAppUrl(company: CompanyInfo, message: string): string {
  const digits = company.whatsappNumber.replace(/\D/g, '');
  const fullNumber = digits.startsWith('591') ? digits : `591${digits}`;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(company: CompanyInfo, subject: string, body: string): string {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
