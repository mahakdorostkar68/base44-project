export const money = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: Number.isInteger(Number(value)) ? 0 : 2,
  }).format(Number(value) || 0);

export const moneyExact = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(value) || 0);

export const dateLong = (value) =>
  new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export const dateShort = (value) =>
  new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export const cartKey = (item) => `${item.slug}|${item.size || ''}|${item.color || ''}`;

export const cartCount = (items) => items.reduce((n, i) => n + i.quantity, 0);

export const cartSubtotal = (items) => items.reduce((n, i) => n + i.price * i.quantity, 0);

export const titleCase = (str) =>
  String(str || '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
