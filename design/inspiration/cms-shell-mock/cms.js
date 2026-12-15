/* Shared shell for the CMS example screens: icon sprite, sidebar, top bar, command palette. */
(function () {
	const ICONS = {
		layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
		doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
		nodes: '<rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="9" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M6.5 8v10.5H14M6.5 11.5H14"/>',
		image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5-8 8"/>',
		send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
		globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
		chart: '<path d="M4 4v16h16M8 15l4-5 3 3 5-6"/>',
		plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
		shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.800-1.200-8-4.500-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
		search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
		plus: '<path d="M12 5v14M5 12h14"/>',
		bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.500a2 2 0 0 0 4 0"/>',
		chev: '<path d="M6 9l6 6 6-6"/>',
		'chev-r': '<path d="M9 6l6 6-6 6"/>',
		'chev-l': '<path d="M15 6l-6 6 6 6"/>',
		check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
		x: '<path d="M6 6l12 12M18 6L6 18"/>',
		dots: '<g fill="currentColor" stroke="none"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></g>',
		filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
		cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
		clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
		upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
		download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
		trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
		link: '<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
		eye: '<path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
		grip: '<g fill="currentColor" stroke="none"><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></g>',
		text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
		hash: '<path d="M9 4L7 20M17 4l-2 16M4.500 9H20M4 15h15.500"/>',
		toggle: '<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="2.5"/>',
		code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
		folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
		alert: '<path d="M12 4l9 16H3zM12 10v4.500M12 17.500v.010"/>',
		users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.5 3.2-5.5 6.5-5.5s5.900 2 6.500 5.500M16 4.800a3.500 3.500 0 0 1 0 6.400M18.500 14.800c1.600.8 2.700 2.500 3 5.200"/>',
		key: '<circle cx="8" cy="15" r="4"/><path d="M10.800 12.200L20 3M17 6l3 3M14 9l2.500 2.500"/>',
		bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
		list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.010M4 12h.010M4 18h.010"/>',
		grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
		sparkle: '<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.800 2.200L22 19l-2.200.800L19 22l-.800-2.200L16 19l2.200-.800z"/>',
		comment: '<path d="M4 5h16v11H9l-5 4z"/>',
		history: '<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4M12 8v4l3 2"/>',
		lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
		copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
		refresh: '<path d="M20 12a8 8 0 1 1-2.500-5.800M20 4v4h-4"/>',
		pen: '<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
		video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
		inbox: '<path d="M4 13l2.5-8h11L20 13v6H4zM4 13h5a3 3 0 0 0 6 0h5"/>',
		columns: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="9.5" y="4" width="5" height="10" rx="1.5"/><rect x="16" y="4" width="5" height="13" rx="1.5"/>',
		tree: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
		sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
		desktop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
		tablet: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 17.5h2"/>',
		phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17.5h2"/>',
		external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
		'arrow-r': '<path d="M5 12h14M13 6l6 6-6 6"/>',
		undo: '<path d="M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-3"/>',
		info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/>',
		layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
		menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
		'arrow-u': '<path d="M12 19V5M6 11l6-6 6 6"/>',
		'arrow-d': '<path d="M12 5v14M6 13l6 6 6-6"/>',
		indent: '<path d="M4 6h16M11 12h9M4 18h16M4 9.5l3 2.5-3 2.5"/>',
		outdent: '<path d="M4 6h16M11 12h9M4 18h16M7 9.5L4 12l3 2.5"/>'
	};
	const NAV = [
		['Content', [['overview', 'Overview', 'layout'], ['inbox', 'Inbox', 'inbox', '3'], ['content', 'Content', 'doc', '138'], ['models', 'Content Models', 'nodes'], ['media', 'Media Library', 'image']]],
		['Delivery', [['board', 'Workflow', 'columns'], ['publishing', 'Publishing', 'send', '7'], ['navigation', 'Navigation', 'tree'], ['localization', 'Localization', 'globe']]],
		['Workspace', [['insights', 'Insights', 'chart'], ['integrations', 'Integrations', 'plug'], ['governance', 'Governance', 'shield'], ['settings', 'Settings', 'sliders']]],
		['Reference', [['states', 'UI states', 'layers']]]
	];
	const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
	const page = document.body.dataset.page;
	const pages = NAV.flatMap((group) => group[1].map((item) => ({ id: item[0], label: item[1], icon: item[2], count: item[3], group: group[0], href: `cms-${item[0]}.html` })));
	const current = pages.find((p) => p.id === page);
	const crumbs = (document.body.dataset.crumbs || (current ? current.label : '')).split(' > ');

	const sprite = `<svg aria-hidden="true" style="position:absolute;width:0;height:0">${Object.keys(ICONS).map((k) => `<symbol id="i-${k}" viewBox="0 0 24 24">${ICONS[k]}</symbol>`).join('')}</svg>`;
	const side = `<nav class="side" aria-label="CMS">
		<div class="brand"><span class="brand__mark">P</span><span class="brand__name">Page logo</span>${icon('chev')}</div>
		${NAV.map((group) => `<div class="side__group">${group[0]}</div>${pages.filter((p) => p.group === group[0]).map((p) => `<a class="nav" href="${p.href}"${p.id === page ? ' aria-current="page"' : ''}>${icon(p.icon)}${p.label}${p.count ? `<span class="nav__count">${p.count}</span>` : ''}</a>`).join('')}`).join('')}
		<div class="side__user"><span class="avatar avatar--lg av-a">AV</span><span>Alex Vega<small>Editor</small></span></div>
	</nav>`;
	const top = `<header class="top">
		<div class="crumbs">${crumbs.map((c, i) => (i === crumbs.length - 1 ? `<b>${c}</b>` : `<span>${c}</span>${icon('chev-r')}`)).join('')}</div>
		<button class="top__search" type="button">${icon('search')}<span>Search or jump to…</span><span class="kbd">⌘K</span></button>
		<a class="icon-btn icon-btn--dot" href="cms-inbox.html" aria-label="Inbox, 3 unread">${icon('bell')}</a>
	</header>`;
	document.body.insertAdjacentHTML('afterbegin', sprite + side);
	document.querySelector('.main').insertAdjacentHTML('afterbegin', top);

	/* Command palette: ⌘K / Ctrl+K, arrows to move, Enter to open */
	const items = pages.map((p) => ({ label: p.label, hint: p.group, icon: p.icon, href: p.href })).concat([
		{ label: 'New entry', hint: 'Action', icon: 'plus', href: 'cms-editor.html' },
		{ label: 'Upload media', hint: 'Action', icon: 'upload', href: 'cms-media.html' },
		{ label: 'Invite member', hint: 'Action', icon: 'users', href: 'cms-governance.html' },
		{ label: 'Pale Blue Dot', hint: 'Article · Draft', icon: 'doc', href: 'cms-editor.html' },
		{ label: 'Pale Blue Dot: version history', hint: 'Article', icon: 'history', href: 'cms-history.html' },
		{ label: 'Pale Blue Dot: live preview', hint: 'Article', icon: 'eye', href: 'cms-preview.html' },
		{ label: 'carina-nebula.jpg', hint: 'Image', icon: 'image', href: 'cms-asset.html' },
		{ label: 'Winter exhibition', hint: 'Release · Thu 17 Dec', icon: 'send', href: 'cms-release.html' }
	]);
	document.body.insertAdjacentHTML('beforeend', `<dialog class="palette" aria-label="Search or jump to"><div class="palette__field">${icon('search')}<input type="text" placeholder="Search or jump to…" aria-label="Search or jump to" autocomplete="off"><span class="kbd">esc</span></div><div class="palette__list" role="listbox"></div></dialog>`);
	const dialog = document.querySelector('.palette');
	const input = dialog.querySelector('input');
	const list = dialog.querySelector('.palette__list');
	let matches = [];
	let selected = 0;
	function render() {
		const query = input.value.trim().toLowerCase();
		matches = items.filter((item) => item.label.toLowerCase().includes(query));
		selected = Math.min(selected, Math.max(matches.length - 1, 0));
		list.innerHTML = matches.length
			? matches.map((m, i) => `<a class="palette__item" role="option" aria-selected="${i === selected}" href="${m.href}">${icon(m.icon)}<span>${m.label}</span><small>${m.hint}</small></a>`).join('')
			: '<p class="palette__empty">No results</p>';
	}
	function open() { input.value = ''; selected = 0; render(); dialog.showModal(); }
	input.addEventListener('input', () => { selected = 0; render(); });
	input.addEventListener('keydown', (e) => {
		if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && matches.length) {
			e.preventDefault();
			selected = (selected + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
			render();
		} else if (e.key === 'Enter' && matches[selected]) {
			location.href = matches[selected].href;
		} else if (e.key === 'Escape') {
			e.preventDefault();
			dialog.close();
		}
	});
	dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
	document.querySelector('.top__search').addEventListener('click', open);
	document.addEventListener('keydown', (e) => {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (dialog.open) dialog.close(); else open(); }
	});

	/* Segmented controls */
	document.querySelectorAll('.seg').forEach((seg) => seg.addEventListener('click', (e) => {
		const button = e.target.closest('button');
		if (button) seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
	}));

	/* Toasts: cmsToast('Saved'), cmsToast('Moved to the bin', { action: 'Undo', onAction: restore }), cmsToast('Failed', { tone: 'error' }) */
	document.body.insertAdjacentHTML('beforeend', '<div class="toasts" role="status" aria-live="polite"></div>');
	const toasts = document.querySelector('.toasts');
	window.cmsToast = (message, options = {}) => {
		const toast = document.createElement('div');
		toast.className = 'toast' + (options.tone === 'error' ? ' toast--error' : '');
		toast.innerHTML = icon(options.tone === 'error' ? 'alert' : 'check') + '<span></span>';
		toast.querySelector('span').textContent = message;
		if (options.action) {
			const button = document.createElement('button');
			button.type = 'button';
			button.textContent = options.action;
			button.addEventListener('click', () => { toast.remove(); if (options.onAction) options.onAction(); });
			toast.append(button);
		}
		toasts.append(toast);
		setTimeout(() => toast.remove(), 5000);
	};
})();
