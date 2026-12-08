import { logoLetter } from '../config/site';

export const GET = () =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FFB81C"/><text x="32" y="46" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="40" fill="#4A0D2B">${logoLetter}</text></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
