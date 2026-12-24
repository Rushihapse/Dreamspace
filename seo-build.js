import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { services } from './src/data/services.js';
import { projects } from './src/data/projects.js';
import { blogs } from './src/data/blogs.js';

const origin = 'https://www.dreamspaceinfra.com';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export default function seoBuild() {
  return {
    name: 'dreamspace-search',
    apply: 'build',
    async writeBundle({ dir }) {
      const html = await readFile(resolve(dir, 'index.html'), 'utf8');
      const pages = [
        ['/about', 'About Dreamspace | Architecture & Liaisoning Firm in Pune', 'Meet Ashitosh D. Chougule and Rushikesh A. Hapse and explore how Dreamspace coordinates design, approvals and property services in Pune.'],
        ['/services', 'Architecture, Planning & Property Services in Pune | Dreamspace', 'Explore 14 Dreamspace services in Pune, from architectural design and planning approvals to leasing and property management.'],
        ['/projects', 'Architecture & Planning Projects in Pune | Dreamspace', 'Explore residential, commercial, interior, planning and land conversion projects across Pune and Maharashtra.'],
        ['/blogs', 'Architecture & Planning Insights | Dreamspace Journal, Pune', 'Read practical articles on architecture, building permissions, zone conversion and liaisoning in Pune.'],
        ['/contact', 'Contact Dreamspace | Architecture & Liaisoning Consultants in Pune', 'Contact the Dreamspace team in Wakad, Pune to discuss your site, planning approvals or property requirements.'],
        ...services.map(s => ['/services/' + s.slug, s.title.en + ' in Pune | Dreamspace', s.short.en + ' Serving Pune, PCMC, PMC and PMRDA.', s.image]),
        ...projects.map(p => ['/projects/' + p.slug, p.title + ' in ' + p.location + ' | Dreamspace Projects', p.overview, p.image]),
        ...blogs.map(b => ['/blogs/' + b.slug, b.title + ' | Dreamspace Journal', b.excerpt, b.image])
      ];
      const urls = new Set([origin + '/']);
      for (const [path, title, description, image] of pages) {
        const url = origin + path;
        if (urls.has(url) || !/^\/[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(path) || !description) throw Error(path);
        urls.add(url);
        const tags = { title, description, url, image: new URL(image || '/logo.png', origin).href, 'image:alt': title };
        const page = html.replace(/<title>.*?<\/title>/, () => '<title>' + escape(title) + '</title>')
          .replace(/<link rel="canonical" href="[^"]*"/, '<link rel="canonical" href="' + url + '"')
          .replace(/<meta name="keywords"[^>]*>/, '')
          .replace(/(<meta (?:name|property)="(?:og:|twitter:)?(title|description|url|image|image:alt)" content=")[^"]*"/g,
            (_, prefix, key) => prefix + escape(tags[key]) + '"');
        await mkdir(resolve(dir, path.slice(1)), { recursive: true });
        await writeFile(resolve(dir, path.slice(1), 'index.html'), page);
      }
      await writeFile(resolve(dir, 'sitemap.xml'), [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...Array.from(urls, url => '  <url><loc>' + url + '</loc></url>'),
        '</urlset>'
      ].join('\n'));
    }
  };
}
