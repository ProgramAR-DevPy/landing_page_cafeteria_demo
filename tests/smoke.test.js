import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('landing page', () => {
  it('carga las secciones previstas', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    const page = new DOMParser().parseFromString(html, 'text/html');

    for (const id of ['inicio', 'menu', 'horarios', 'ubicacion', 'contacto', 'footer']) {
      expect(page.getElementById(id)).not.toBeNull();
    }
    expect(page.querySelectorAll('h1')).toHaveLength(1);
  });
});
