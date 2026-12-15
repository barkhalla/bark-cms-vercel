// The whole site: read the Markdown in src/content, write HTML to dist.
// It never imports Bark. Bark edits the files; this turns them into pages.
// `node build.mjs --serve` builds on every page load at http://localhost:5174.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { marked } from 'marked';
import { parse } from 'yaml';

const CONTENT = 'src/content';
const OUT = 'dist';

const HOSTS = {
	netlify: { name: 'Netlify', other: 'Vercel', url: 'https://bark-cms-vercel.vercel.app' },
	vercel: { name: 'Vercel', other: 'Netlify', url: 'https://bark-cms-example.netlify.app' }
};
const host = process.env.NETLIFY ? HOSTS.netlify : process.env.VERCEL ? HOSTS.vercel : HOSTS[readHost()];

function readHost() {
	return existsSync('vercel.json') ? 'vercel' : 'netlify';
}

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function entries(folder) {
	const dir = join(CONTENT, folder);
	if (!existsSync(dir)) return [];
	return readdirSync(dir)
		.filter((f) => f.endsWith('.md'))
		.map((file) => {
			const text = readFileSync(join(dir, file), 'utf8');
			const [, yaml = '', body = text] = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];
			return { slug: file.slice(0, -3), ...parse(yaml), body };
		});
}

function page({ title, description, body }) {
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="stylesheet" href="/site.css">
</head>
<body>
<header class="bar">
	<a class="mark" href="/">Bark <span>Guides</span></a>
	<nav class="links">
		<a class="home-link" href="/">Guides</a>
		<a href="/journal/">Journal</a>
		<a class="cms" href="/admin/auth/demo">Try the CMS</a>
	</nav>
</header>
${body}
<footer class="foot">
	<p>This copy runs on <b>${host.name}</b>. The same site, from its own repository, <a href="${host.url}">runs on ${host.other}</a>.</p>
	<p><a href="https://github.com/barkhalla/bark-cms">Bark on GitHub</a></p>
</footer>
<script src="/admin/live-reload.js" defer></script>
</body>
</html>
`;
}

export function build() {
	const home = parse(readFileSync(join(CONTENT, 'pages/home.yml'), 'utf8')) ?? {};
	const guides = entries('tutorials')
		.filter((g) => !g.draft)
		.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || String(a.title).localeCompare(String(b.title)));
	const num = (i) => String(i + 1).padStart(2, '0');

	rmSync(OUT, { recursive: true, force: true });
	mkdirSync(join(OUT, 'guides'), { recursive: true });
	if (existsSync(join(CONTENT, 'public'))) cpSync(join(CONTENT, 'public'), OUT, { recursive: true });
	cpSync('src/site/site.css', join(OUT, 'site.css'));
	mkdirSync(join(OUT, 'fonts'));
	for (const font of ['400-normal', '400-italic', '600-normal']) {
		cpSync(`node_modules/@fontsource/lora/files/lora-latin-${font}.woff2`, join(OUT, 'fonts', `lora-latin-${font}.woff2`));
	}

	const list = guides
		.map(
			(g, i) => `<li>
		<a class="row" href="/guides/${g.slug}/">
			<span class="num" style="view-transition-name: num-${g.slug}">${num(i)}</span>
			<span class="text">
				<span class="title" style="view-transition-name: title-${g.slug}">${esc(g.title)}</span>
				<span class="summary">${esc(g.summary)}</span>
			</span>
			${g.level ? `<span class="badge">${esc(g.level)}</span>` : ''}
		</a>
	</li>`
		)
		.join('\n\t');

	writeFileSync(
		join(OUT, 'index.html'),
		page({
			title: `${home.title ?? 'Bark'} · Bark Guides`,
			description: home.intro,
			body: `<main class="home">
	<section class="hero">
		<p class="kicker">${esc(home.kicker ?? 'A small CMS for sites in a Git repository')}</p>
		<h1>${esc(home.title)}</h1>
		<p class="intro">${esc(home.intro)}</p>
	</section>
	<ol class="guides">
	${list}
	</ol>
</main>`
		})
	);

	guides.forEach((g, i) => {
		const prev = guides[i - 1];
		const next = guides[i + 1];
		const dir = join(OUT, 'guides', g.slug);
		mkdirSync(dir, { recursive: true });
		writeFileSync(
			join(dir, 'index.html'),
			page({
				title: `${g.title} · Bark Guides`,
				description: g.summary,
				body: `<main class="guide">
	<a class="back" href="/">All guides</a>
	<p class="meta"><span class="num" style="view-transition-name: num-${g.slug}">${num(i)}</span>${g.level ? ` <span class="badge">${esc(g.level)}</span>` : ''}</p>
	<h1 style="view-transition-name: title-${g.slug}">${esc(g.title)}</h1>
	${g.summary ? `<p class="lede">${esc(g.summary)}</p>` : ''}
	${g.cover ? `<figure class="cover"><img src="${esc(g.cover)}" alt=""></figure>` : ''}
	<div class="prose">${marked.parse(g.body ?? '')}</div>
	<nav class="pager">
		${prev ? `<a class="prev" href="/guides/${prev.slug}/"><small>Before</small>${esc(prev.title)}</a>` : '<span></span>'}
		${next ? `<a class="next" href="/guides/${next.slug}/"><small>Next</small>${esc(next.title)}</a>` : ''}
	</nav>
</main>`
			})
		);
	});

	writeFileSync(
		join(OUT, '404.html'),
		page({
			title: 'Not found · Bark Guides',
			description: '',
			body: `<main class="guide"><h1>Not here</h1><p class="lede">That page doesn't exist. <a href="/">All guides</a></p></main>`
		})
	);
	buildJournal();
	return guides.length;
}

// A sample blog with pictures, to try image fields and the list's thumbnails in the demo
const DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const dateOf = (d) => (d ? DATE.format(new Date(d)) : '');

function buildJournal() {
	const posts = entries('journal')
		.filter((p) => !p.draft)
		.sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')));
	mkdirSync(join(OUT, 'journal'), { recursive: true });

	const list = posts
		.map(
			(p) => `<li>
		<a class="post-row" href="/journal/${p.slug}/">
			${p.cover ? `<img class="thumb" src="${esc(p.cover)}" alt="" loading="lazy" style="view-transition-name: cover-${p.slug}">` : '<span class="thumb"></span>'}
			<span class="text">
				<span class="title" style="view-transition-name: title-${p.slug}">${esc(p.title)}</span>
				<span class="summary">${esc(p.summary)}</span>
				<span class="when">${dateOf(p.date)}${p.kind ? ` · ${esc(p.kind)}` : ''}</span>
			</span>
		</a>
	</li>`
		)
		.join('\n\t');

	writeFileSync(
		join(OUT, 'journal', 'index.html'),
		page({
			title: 'Journal · Bark Guides',
			description: 'A sample blog to try Bark on: news from Paper Lanterns, a band that only exists here.',
			body: `<main class="home">
	<section class="hero">
		<p class="kicker">A sample blog to try Bark on</p>
		<h1>Journal</h1>
		<p class="intro">News from Paper Lanterns, a band that only exists here. Open it in the CMS to change a picture, write a post or reorder the list.</p>
	</section>
	<ol class="posts">
	${list}
	</ol>
</main>`
		})
	);

	for (const p of posts) {
		const dir = join(OUT, 'journal', p.slug);
		mkdirSync(dir, { recursive: true });
		writeFileSync(
			join(dir, 'index.html'),
			page({
				title: `${p.title} · Journal`,
				description: p.summary,
				body: `<main class="guide">
	<a class="back" href="/journal/">Journal</a>
	<p class="meta"><span class="num">${dateOf(p.date)}</span>${p.kind ? ` <span class="badge">${esc(p.kind)}</span>` : ''}</p>
	<h1 style="view-transition-name: title-${p.slug}">${esc(p.title)}</h1>
	${p.summary ? `<p class="lede">${esc(p.summary)}</p>` : ''}
	${p.cover ? `<figure class="cover"><img src="${esc(p.cover)}" alt="" style="view-transition-name: cover-${p.slug}"></figure>` : ''}
	<div class="prose">${marked.parse(p.body ?? '')}</div>
</main>`
			})
		);
	}
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };

if (process.argv.includes('--serve')) {
	createServer((req, res) => {
		let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
		if (path.endsWith('/')) path += 'index.html';
		if (!extname(path)) path += '/index.html';
		if (path.endsWith('.html')) build();
		const file = join(OUT, path);
		if (!existsSync(file)) {
			res.writeHead(404, { 'content-type': TYPES['.html'] }).end(readFileSync(join(OUT, '404.html')));
			return;
		}
		res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
	}).listen(5174, () => console.log('[site] http://localhost:5174 (npm run cms edits the content at :5173)'));
} else {
	console.log(`[site] ${build()} guides → ${OUT}/ (${host.name})`);
}
