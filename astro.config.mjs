import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

export default defineConfig({
	// Dirección pública (GitHub Pages). Si luego usa un dominio propio, cámbielo aquí.
	site: 'https://josiasmisael.github.io',
	integrations: [icon()],
	vite: { plugins: [tailwindcss()] }
});
