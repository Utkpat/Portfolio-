const root = document.documentElement;
const body = document.body;

// Theme toggle with localStorage
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') body.classList.add('light');
updateThemeIcon();
themeToggle?.addEventListener('click', () => {
	body.classList.toggle('light');
	localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
	updateThemeIcon();
});
function updateThemeIcon() {
	const isLight = body.classList.contains('light');
	if (themeToggle) themeToggle.textContent = isLight ? '🌞' : '🌙';
}

// Mobile nav
const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');
navToggle?.addEventListener('click', () => {
	const expanded = navToggle.getAttribute('aria-expanded') === 'true';
	navToggle.setAttribute('aria-expanded', String(!expanded));
	nav?.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
	nav?.classList.remove('open');
	navToggle?.setAttribute('aria-expanded', 'false');
}));

// Reveal on scroll
const reveals = document.querySelectorAll('[data-reveal]');
const io = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			entry.target.classList.add('is-visible');
			io.unobserve(entry.target);
		}
	});
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

// Back to top
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
	if (window.scrollY > 500) backToTop?.classList.add('visible');
	else backToTop?.classList.remove('visible');
});
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Project filters
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-card');
filters.forEach(btn => btn.addEventListener('click', () => {
	filters.forEach(f => f.classList.remove('active'));
	btn.classList.add('active');
	const type = btn.dataset.filter;
	cards.forEach(card => {
		card.style.display = type === 'all' || card.dataset.type === type ? '' : 'none';
	});
}));

// Project modals
const modalMap = {
	grocify: document.getElementById('modal-grocify'),
	helmet: document.getElementById('modal-helmet'),
	sih: document.getElementById('modal-sih'),
	'cert-mongodb': document.getElementById('modal-cert-mongodb'),
	'cert-ai': document.getElementById('modal-cert-ai'),
	'cert-managerial': document.getElementById('modal-cert-managerial'),
	'cert-dsa': document.getElementById('modal-cert-dsa')
};
document.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => {
	const key = btn.getAttribute('data-open');
	const modal = modalMap[key];
	if (modal) openModal(modal);
}));
function openModal(modal) {
	modal.removeAttribute('hidden');
	const closeBtn = modal.querySelector('.modal-close');
	const onKey = (e) => { if (e.key === 'Escape') close(); };
	const onClickBackdrop = (e) => { if (e.target === modal) close(); };
	const close = () => {
		modal.setAttribute('hidden', '');
		document.removeEventListener('keydown', onKey);
		modal.removeEventListener('click', onClickBackdrop);
		closeBtn?.removeEventListener('click', close);
	};
	closeBtn?.addEventListener('click', close);
	document.addEventListener('keydown', onKey);
	modal.addEventListener('click', onClickBackdrop);
}

// Presentation mode
const presenter = document.getElementById('presenter');
const presentToggle = document.getElementById('presentToggle');
if (presenter && presentToggle) {
	const slides = Array.from(presenter.querySelectorAll('.slide'));
	const btnPrev = presenter.querySelector('[data-action="prev"]');
	const btnNext = presenter.querySelector('[data-action="next"]');
	const btnClose = presenter.querySelector('[data-action="close"]');
	const progress = presenter.querySelector('.presenter-progress .bar');
	let index = 0;

	function setActive(i) {
		index = Math.max(0, Math.min(i, slides.length - 1));
		slides.forEach((s, idx) => s.classList.toggle('active', idx === index));
		if (progress) progress.style.width = `${((index + 1) / slides.length) * 100}%`;
	}
	function open() {
		presenter.removeAttribute('hidden');
		setActive(index);
		document.addEventListener('keydown', onKey);
	}
	function close() {
		presenter.setAttribute('hidden', '');
		document.removeEventListener('keydown', onKey);
	}
	function onKey(e) {
		if (e.key === 'Escape') return close();
		if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') return setActive(index + 1);
		if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') return setActive(index - 1);
	}
	presentToggle.addEventListener('click', () => { index = 0; open(); });
	btnClose?.addEventListener('click', close);
	btnPrev?.addEventListener('click', () => setActive(index - 1));
	btnNext?.addEventListener('click', () => setActive(index + 1));
	presenter.addEventListener('click', (e) => { if (e.target === presenter) close(); });
}



