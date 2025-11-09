document.addEventListener('DOMContentLoaded', () => {
	console.log('scripts.js iniciado (geração dinâmica de produtos)');

	const grid = document.getElementById('productsGrid');
	const panel = document.getElementById('productPanel');
	const overlay = document.getElementById('overlay');
	const closeBtn = document.getElementById('closePanel');
	const panelTitle = document.getElementById('panelTitle');
	const panelDesc = document.getElementById('panelDesc');
	const panelLink = document.getElementById('panelLink');

	const searchInput = document.getElementById('productSearch');
	const searchLive = document.getElementById('searchLive');
	const categoryBar = document.getElementById('categoryBar');

	if (!grid || !panel) {
		console.error('Elementos essenciais não encontrados (grid/panel).');
		return;
	}

	let lastFocusedElement = null;
	let currentTrigger = null;
	let currentCategory = 'Todos';

	// dados dos produtos (title, desc, category, link)
	const productData = [
		{ title: "Jogo de Lençóis", desc: "Lençóis 100% algodão, 4 peças, toque macio.", category: "Cama", link: "" },
		{ title: "Toalhas de Banho", desc: "Toalhas de banho em algodão felpudo, cores neutras.", category: "Banho", link: "" },
		{ title: "Toalhas de Rosto", desc: "Conjunto de toalhas de rosto combinando com o banho.", category: "Banho", link: "" },
		{ title: "Travesseiros", desc: "Travesseiros de fibra com boa sustentação.", category: "Cama", link: "" },
		{ title: "Cobertor de Lã", desc: "Cobertor quente e leve, ideal para inverno.", category: "Cama", link: "" },
		{ title: "Colcha de Cama", desc: "Colcha decorativa para cama casal, acabamento delicado.", category: "Cama", link: "" },
		{ title: "Tapete de Sala", desc: "Tapete antiderrapante para sala, fácil limpeza.", category: "Sala", link: "" },
		{ title: "Cortinas", desc: "Cortinas blackout para quarto, bloqueio de luz.", category: "Quarto", link: "" },
		{ title: "Jogo de Panelas", desc: "Panelas antiaderentes de diversos tamanhos.", category: "Cozinha", link: "" },
		{ title: "Conjunto de Pratos", desc: "Pratos em porcelana para uso diário e ocasiões.", category: "Mesa", link: "" },
		{ title: "Conjunto de Talheres", desc: "Talheres inox com bom acabamento.", category: "Mesa", link: "" },
		{ title: "Conjunto de Copos", desc: "Copos resistentes para uso cotidiano.", category: "Mesa", link: "" },
		{ title: "Jarra de Vidro", desc: "Jarra elegante para água ou sucos.", category: "Cozinha", link: "" },
		{ title: "Conjunto de Xícaras", desc: "Xícaras para café com pires combinando.", category: "Cozinha", link: "" },
		{ title: "Bule de Café", desc: "Bule clássico para servir café.", category: "Cozinha", link: "" },
		{ title: "Conjunto de Tigelas", desc: "Tigelas para cereais e refeições leves.", category: "Mesa", link: "" },
		{ title: "Tábua de Corte", desc: "Tábua resistente, ideal para preparar alimentos.", category: "Cozinha", link: "" },
		{ title: "Conjunto de Facas", desc: "Facas afiadas para cozinha e churrasco.", category: "Cozinha", link: "" },
		{ title: "Liquidificador", desc: "Liquidificador potente para sucos e sopas.", category: "Eletrodomésticos", link: "" },
		{ title: "Batedeira", desc: "Batedeira para massas e cremes.", category: "Eletrodomésticos", link: "" },
		{ title: "Assadeira", desc: "Assadeira antiaderente para bolos e assados.", category: "Cozinha", link: "" },
		{ title: "Forma de Bolo", desc: "Forma para bolos com acabamento durável.", category: "Cozinha", link: "" },
		{ title: "Conjunto de Utensílios", desc: "Espátulas, conchas e utensílios básicos.", category: "Cozinha", link: "" },
		{ title: "Luminária de Mesa", desc: "Luminária decorativa para leitura.", category: "Decoração", link: "" },
		{ title: "Espelho Decorativo", desc: "Espelho para parede com moldura charmosa.", category: "Decoração", link: "" },
		{ title: "Porta-retratos", desc: "Porta-retratos para fotos especiais.", category: "Decoração", link: "" },
		{ title: "Vaso de Cerâmica", desc: "Vaso artesanal para plantas e flores.", category: "Decoração", link: "" },
		{ title: "Vasos de Porcelana", desc: "Conjunto de vasos delicados para decoração.", category: "Decoração", link: "" },
		{ title: "Toalhas de Mesa", desc: "Toalhas que combinam com a louça e decoração.", category: "Mesa", link: "" },
		{ title: "Sousplat", desc: "Sousplats para embelezar a mesa posta.", category: "Mesa", link: "" },
		{ title: "Centro de Mesa", desc: "Peça central para decorar a mesa nas refeições.", category: "Mesa", link: "" },
		{ title: "Kit Organizadores", desc: "Organizadores para armário e gavetas.", category: "Organização", link: "" },
		{ title: "Ferro de Passar", desc: "Ferro prático com ajuste de temperatura.", category: "Eletrodomésticos", link: "" },
		{ title: "Cabides de Madeira", desc: "Cabides resistentes para roupas e casacos.", category: "Organização", link: "" },
		{ title: "Caixa Organizadora", desc: "Caixa para organizar objetos e mantimentos.", category: "Organização", link: "" },
		{ title: "Conjunto de Copos para Vinho", desc: "Taças para vinho com design elegante.", category: "Mesa", link: "" },
		{ title: "Abridor e Saca-rolhas", desc: "Kit para servir vinhos com praticidade.", category: "Cozinha", link: "" },
		{ title: "Relógio de Parede", desc: "Relógio funcional para sala ou cozinha.", category: "Decoração", link: "" },
		{ title: "Caixa de Ferramentas", desc: "Ferramentas básicas para pequenos reparos.", category: "Ferramentas", link: "" },
		{ title: "Conjunto de Panelas de Ferro", desc: "Panelas de ferro para cozinhar com sabor.", category: "Cozinha", link: "" }
	];

	// cria elemento .product a partir de dados
	function createProductElement(item){
		const el = document.createElement('div');
		el.className = 'product';
		el.setAttribute('tabindex', '0');
		el.dataset.title = item.title || '';
		el.dataset.desc = item.desc || '';
		el.dataset.category = item.category || '';
		el.dataset.link = item.link || '';

		const inner = document.createElement('div');
		inner.className = 'product-inner';
		const label = document.createElement('span');
		label.className = 'label';
		label.textContent = item.title || '';
		inner.appendChild(label);
		el.appendChild(inner);

		// acessibilidade e listener direto
		el.setAttribute('role', 'button');
		el.setAttribute('aria-controls', 'productPanel');
		el.setAttribute('aria-expanded', 'false');

		el.addEventListener('click', () => {
			openPanel({
				title: el.dataset.title,
				desc: el.dataset.desc,
				link: el.dataset.link
			}, el);
		});

		el.addEventListener('keydown', (e) => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				el.click();
			}
		});

		return el;
	}

	// popular a grid com productData
	function populateGrid(){
		grid.innerHTML = '';
		productData.forEach(item => {
			const prodEl = createProductElement(item);
			grid.appendChild(prodEl);
		});
	}
	populateGrid();

	// after generating, build categories (uses current DOM products)
	function buildCategories() {
		const products = Array.from(document.querySelectorAll('.product'));
		const cats = new Set();
		products.forEach(p => {
			const c = (p.dataset.category || '').trim();
			if (c) cats.add(c);
		});
		const sorted = Array.from(cats).sort();
		sorted.unshift('Todos');

		if (!categoryBar) return;
		categoryBar.innerHTML = '';
		sorted.forEach((cat, idx) => {
			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'category-btn';
			btn.textContent = cat;
			btn.setAttribute('data-category', cat);
			btn.setAttribute('aria-pressed', cat === 'Todos' ? 'true' : 'false');
			if (idx === 0) btn.classList.add('active');
			btn.addEventListener('click', () => {
				currentCategory = cat;
				Array.from(categoryBar.querySelectorAll('.category-btn')).forEach(b=>{
					const same = b === btn;
					b.setAttribute('aria-pressed', same ? 'true' : 'false');
					b.classList.toggle('active', same);
				});
				filterProducts(searchInput ? searchInput.value : '');
			});
			categoryBar.appendChild(btn);
		});
	}
	buildCategories();

	function getFocusableInPanel() {
		const selectors = 'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])';
		return panel ? Array.from(panel.querySelectorAll(selectors)).filter(el => !el.hasAttribute('disabled')) : [];
	}

	function openPanel(data, triggerElem) {
		if (!panel) return;
		panelTitle.textContent = data.title || 'Produto';
		panelDesc.textContent = data.desc || 'Sem descrição por enquanto.';
		if (data.link && data.link.trim()) {
			panelLink.href = data.link;
			panelLink.textContent = data.link;
		} else {
			panelLink.removeAttribute('href');
			panelLink.textContent = 'Nenhum link';
		}

		if (triggerElem) {
			currentTrigger = triggerElem;
			currentTrigger.setAttribute('aria-expanded', 'true');
			lastFocusedElement = document.activeElement;
		}

		panel.classList.add('open');
		overlay && (overlay.hidden = false);
		panel.setAttribute('aria-hidden', 'false');

		panel.focus();
		setTimeout(() => {
			const focusables = getFocusableInPanel();
			if (focusables.length) focusables[0].focus();
		}, 10);
	}

	function closePanel() {
		if (!panel) return;
		panel.classList.remove('open');
		overlay && (overlay.hidden = true);
		panel.setAttribute('aria-hidden', 'true');

		if (currentTrigger) {
			currentTrigger.setAttribute('aria-expanded', 'false');
			currentTrigger = null;
		}

		if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
			lastFocusedElement.focus();
			lastFocusedElement = null;
		}
	}

	// delegação também disponível (redundância)
	grid.addEventListener('click', (e) => {
		const prod = e.target.closest('.product');
		if (!prod) return;
		openPanel({
			title: prod.dataset.title,
			desc: prod.dataset.desc,
			link: prod.dataset.link
		}, prod);
	});

	// fechar handlers
	if (closeBtn) closeBtn.addEventListener('click', closePanel);
	if (overlay) overlay.addEventListener('click', closePanel);
	window.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') closePanel();

		// focus trap
		if (panel && panel.classList.contains('open') && e.key === 'Tab') {
			const focusables = getFocusableInPanel();
			if (focusables.length === 0) {
				e.preventDefault();
				return;
			}
			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			if (e.shiftKey && document.activeElement === first) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && document.activeElement === last) {
				e.preventDefault();
				first.focus();
			}
		}
	});

	// filtro combinado por query + categoria
	function filterProducts(query){
		query = (query || '').trim().toLowerCase();
		let visible = 0;
		const products = Array.from(document.querySelectorAll('.product'));
		products.forEach(p => {
			const title = (p.dataset.title || '').toLowerCase();
			const label = (p.textContent || '').toLowerCase();
			const cat = (p.dataset.category || '').toLowerCase();
			const matchQuery = (!query) || title.includes(query) || label.includes(query);
			const matchCategory = (currentCategory === 'Todos') || (cat === currentCategory.toLowerCase());
			const match = matchQuery && matchCategory;
			p.style.display = match ? '' : 'none';
			if (match) visible++;
		});
		if (!searchLive) return;
		if (visible === 0) searchLive.textContent = 'Nenhum produto encontrado.';
		else if (visible === 1) searchLive.textContent = '1 produto encontrado.';
		else searchLive.textContent = visible + ' produtos encontrados.';
	}

	// hooks busca
	if (searchInput){
		searchInput.addEventListener('input', (e) => filterProducts(e.target.value));
		searchInput.addEventListener('keydown', (e) => {
			if (e.key === 'Escape') {
				searchInput.value = '';
				filterProducts('');
				searchInput.blur();
			}
		});
	}

	// inicializa filtros
	filterProducts('');
});
