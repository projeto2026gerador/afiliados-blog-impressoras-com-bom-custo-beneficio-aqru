import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://afiliados-blog-impressoras-com-bom-custo-beneficio-aqru.pages.dev',
	integrations: [sitemap()],
});
