export const WHATSAPP_URL = 'https://wa.me/5215539327106';

export const inquiryFields = [
  { id: 'nombre', label: 'Nombre', type: 'text', colSpan: 1, autoComplete: 'name' },
  { id: 'empresa', label: 'Empresa', type: 'text', colSpan: 1, autoComplete: 'organization' },
  { id: 'correo', label: 'Correo', type: 'email', colSpan: 1, autoComplete: 'email' },
  { id: 'telefono', label: 'Teléfono', type: 'tel', colSpan: 1, autoComplete: 'tel' },
  { id: 'ciudad', label: 'Ciudad', type: 'text', colSpan: 1, autoComplete: 'address-level2' },
  {
    id: 'producto', label: 'Producto de interés', type: 'select', colSpan: 1,
    options: [
      { value: '', label: 'Selecciona...' },
      { value: 'alcachofa', label: 'Alcachofa' },
      { value: 'esparrago', label: 'Espárrago' },
      { value: 'arugula', label: 'Arúgula' },
    ],
  },
  {
    id: 'tipo_cliente', label: 'Tipo de cliente', type: 'select', colSpan: 2,
    options: [
      { value: '', label: 'Selecciona...' },
      { value: 'restaurante', label: 'Restaurante' },
      { value: 'hotel', label: 'Hotel' },
      { value: 'distribuidor', label: 'Distribuidor' },
    ],
  },
  { id: 'mensaje', label: 'Mensaje', type: 'textarea', colSpan: 2 },
];

export function createWhatsAppInquiryUrl(formData) {
  const details = inquiryFields.map((field) => {
    const value = String(formData.get(field.id) ?? '').trim();
    const label = field.options?.find((option) => option.value === value)?.label ?? value;
    return field.type === 'textarea' ? `\n${field.label}:\n${label}` : `${field.label}: ${label}`;
  });
  const message = [
    'Hola, Siempre Alcachofa. Me gustaría solicitar información y una cotización.',
    '',
    ...details,
  ].join('\n');

  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
