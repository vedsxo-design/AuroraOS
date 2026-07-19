const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});
mainNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => mainNav.classList.remove('open')));

const modeData = {
  ru: {
    play: { kicker: 'ИГРОВОЙ РЕЖИМ / НОЛЬ ШУМА', title: 'Твоя игра,<br /><em>на пике.</em>', description: 'AuroraOS освобождает ресурсы в один клик, прячет лишнее и держит каждую миллисекунду под контролем.', list: ['Умная маршрутизация ресурсов', 'Оптимизация frame-time', 'Мгновенный focus-overlay'] },
    create: { kicker: 'РЕЖИМ СОЗДАНИЯ / ПОТОК', title: 'Больше места<br />для <em>идей.</em>', description: 'Творческий режим собирает инструменты рядом, а систему настраивает под длинные сессии без лишнего шума.', list: ['Проектные рабочие пространства', 'Точная цветопередача', 'Студия захвата в один клик'] },
    focus: { kicker: 'РЕЖИМ ФОКУСА / ТИХАЯ СИЛА', title: 'Всё важное<br />на своём <em>месте.</em>', description: 'Мягкая среда для задач, где уведомления становятся тише, а важное — виднее с первого взгляда.', list: ['Адаптивные уведомления', 'Таймеры deep work', 'Управление естественным языком'] },
  },
  en: {
    play: { kicker: 'PLAY MODE / ZERO DISTRACTION', title: 'Your game,<br />at its <em>best.</em>', description: 'AuroraOS frees resources in one click, hides the noise and keeps every millisecond in your control.', list: ['Smart resource routing', 'Frame-time optimization', 'Instant focus overlay'] },
    create: { kicker: 'CREATE MODE / FLOW STATE', title: 'Make room<br />for <em>ideas.</em>', description: 'A creative workspace that keeps your tools close and your system calm through long sessions.', list: ['Project-aware workspaces', 'Color-accurate performance', 'One-click capture studio'] },
    focus: { kicker: 'FOCUS MODE / QUIET POWER', title: 'Everything<br />in its <em>place.</em>', description: 'A softer environment for deep work, with quieter notifications and a clearer view of what matters.', list: ['Adaptive notifications', 'Deep work timers', 'Natural language controls'] },
  },
};

const translations = {
  ru: {
    headerCta: 'Получить доступ <span>↗</span>', navSystem: 'Система', navNeivum: 'NEIVUM 0.1', navSecurity: 'Технологии', navEcosystem: 'Экосистема', navLab: '3D Lab', navVision: 'Видение',
    heroEyebrow: '<span class="status-dot"></span> AURORAOS / ЗАКРЫТЫЙ PREVIEW 0.1', heroTitle: 'Играй<br /><em>на полную.</em>', heroLede: 'ОС, которая держит игру в фокусе, работу — в потоке, а сложность — на заднем плане.', heroPrimary: 'Записаться в preview <span>↗</span>', heroSecondary: 'Смотреть возможности <span>↓</span>', heroProof: 'Уже 2 400+ человек<br /><b>строят будущее вместе</b>',
    signal1: 'СОЗДАНА ДЛЯ<br /><b>ДОЛГОЙ ИГРЫ</b>', signal2: '01 — ЗАДЕРЖКА<br /><b>БЕЗ КОМПРОМИССОВ</b>', signal3: '02 — СПОКОЙСТВИЕ<br /><b>ПО УМОЛЧАНИЮ</b>', signal4: '03 — ИНТЕЛЛЕКТ<br /><b>НА ВАШЕЙ СТОРОНЕ</b>',
    systemEyebrow: 'СИСТЕМА AURORA', systemTitle: 'Одна ОС.<br /><span>Любой режим.</span>', systemDesc: 'Удобный интерфейс, который меняется под задачу, а не заставляет вас менять привычки.', tabPlay: 'Игровой режим', tabCreate: 'Режим создания', tabFocus: 'Режим фокуса', modeMore: 'Открыть слой <span>↗</span>', optimized: 'СИСТЕМА ОПТИМИЗИРОВАНА',
    neivumCaption: 'Ваш ambient intelligence', neivumEyebrow: 'ВСТРОЕН В ЯДРО', neivumTitle: 'Разум<br /><em>рядом.</em>', neivumDesc: 'NEIVUM 0.1 понимает контекст — от игры и приложений до ваших привычек. Помогает вовремя и умеет отойти в сторону.', contextAware: 'ПОНИМАЕТ КОНТЕКСТ', chatMessage: 'Я заметил, что матч начинается через 4 минуты. Оптимизировать систему и включить тихие уведомления?', chatYes: 'Да, подготовь', chatNo: 'Не сейчас',
    securityEyebrow: 'ТИХАЯ СИЛА', securityTitle: 'Защита,<br /><span>которая думает.</span>', securityDesc: 'AI Shield замечает странное поведение раньше, чем оно становится проблемой. Без паники, всплывающих окон и непонятных решений.', shieldActive: 'AI SHIELD / АКТИВЕН', allClear: 'Всё чисто.', shieldLast: 'Последняя проверка завершена 2 мин назад.', threats: 'угрозы', files: 'файлов', offline: 'offline-first', note1: 'Объяснимость по умолчанию', note1p: 'Каждое решение AI Shield можно понять и проверить.', note2: 'Приватность прежде всего', note2p: 'Ваши данные остаются на вашем устройстве, когда это возможно.', note3: 'Быстро, когда важно', note3p: 'Защита работает в фоне и не съедает производительность.',
    ecosystemEyebrow: 'ЭКОСИСТЕМА AURORA', ecosystemTitle: 'Создана вокруг<br /><em>вашего ритма.</em>', ecosystemDesc: 'Три слоя, которые работают как один: игра, работа и защита — в ритме вашего дня.', card1: 'Игровой центр,<br /><em>который знает вас.</em>', card1p: 'Соберите библиотеку, цели и режимы в одном тихом командном центре.', card1link: 'Открыть игровой слой <span>↗</span>', card2: 'Рабочие пространства<br /><em>с воздухом.</em>', card2p: 'Контексты переключаются одним движением, а не десятью окнами.', card3: 'Безопасность<br /><em>без шума.</em>', card3p: 'Умная защита объясняет, что происходит, и не мешает производительности.',
    labEyebrow: 'СЛОЙ AURORA', labTitle: 'Почувствуй систему<br /><em>в трёх измерениях.</em>', labDesc: 'Интерфейс AuroraOS не просто выглядит глубоко — он помогает видеть состояние системы, контекст и следующий шаг.', labLink: 'Исследовать Aurora layer <span>↗</span>', labCursor: 'ДВИГАЙТЕ, ЧТОБЫ ИССЛЕДОВАТЬ',
    visionEyebrow: 'СДЕЛАНО AURORA CORPORATION', visionTitle: 'Меньше трения.<br /><em>Больше тебя.</em>', visionDesc: 'Мы строим ОС, в которой технологии становятся тише, а возможности — заметнее.', visionButton: 'Стать частью Aurora <span>↗</span>', finalEyebrow: 'ПЕРВЫЙ СВЕТ УЖЕ БЛИЗКО', finalTitle: 'Готовы, когда<br /><em>готовы вы.</em>', finalDesc: 'Оставьте email — мы пришлем приглашение, когда откроется следующая волна preview.', finalButton: 'Получить приглашение <span>↗</span>', footerNote: 'Новая операционная система для движения вперёд.', privacy: 'Конфиденциальность', contact: 'Контакты', modalClose: 'Закрыть', modalEyebrow: 'AURORAOS / ЗАКРЫТЫЙ PREVIEW', modalTitle: 'Встретимся<br /><em>на старте.</em>', modalDesc: 'Оставьте email, и мы отправим приглашение в следующую волну тестирования.', emailLabel: 'Ваш email', submit: 'Отправить заявку <span>↗</span>', submitted: 'Заявка отправлена ✓', success: 'Готово — мы свяжемся с вами первыми.',
  },
  en: {
    headerCta: 'Request access <span>↗</span>', navSystem: 'System', navNeivum: 'NEIVUM 0.1', navSecurity: 'Technologies', navEcosystem: 'Ecosystem', navLab: '3D Lab', navVision: 'Vision',
    heroEyebrow: '<span class="status-dot"></span> AURORAOS / PRIVATE PREVIEW 0.1', heroTitle: 'Play in<br /><em>full color.</em>', heroLede: 'An OS that keeps play in focus, work in flow and complexity in the background.', heroPrimary: 'Join the preview <span>↗</span>', heroSecondary: 'Explore capabilities <span>↓</span>', heroProof: '2,400+ people<br /><b>are building forward</b>',
    signal1: 'BUILT FOR THE<br /><b>LONG RUN</b>', signal2: '01 — LATENCY<br /><b>WITHOUT COMPROMISE</b>', signal3: '02 — CALM<br /><b>BY DEFAULT</b>', signal4: '03 — INTELLIGENCE<br /><b>ON YOUR SIDE</b>',
    systemEyebrow: 'THE AURORA SYSTEM', systemTitle: 'One OS.<br /><span>Every mode.</span>', systemDesc: 'A beautifully adaptable interface that changes with the task, not your habits.', tabPlay: 'Play mode', tabCreate: 'Create mode', tabFocus: 'Focus mode', modeMore: 'Explore the layer <span>↗</span>', optimized: 'SYSTEM OPTIMIZED',
    neivumCaption: 'Your ambient intelligence', neivumEyebrow: 'BUILT INTO THE CORE', neivumTitle: 'Meet the mind<br /><em>next to you.</em>', neivumDesc: 'NEIVUM 0.1 understands context — from your game and apps to your habits. It helps at the right moment, then steps back.', contextAware: 'CONTEXT AWARE', chatMessage: 'I noticed your match starts in 4 minutes. Optimize the system and turn on quiet notifications?', chatYes: 'Yes, prepare', chatNo: 'Not now',
    securityEyebrow: 'A QUIET KIND OF POWER', securityTitle: 'Protection that<br /><span>thinks ahead.</span>', securityDesc: 'AI Shield notices strange behavior before it becomes a problem. No panic, pop-ups or opaque decisions.', shieldActive: 'AI SHIELD / ACTIVE', allClear: 'All clear.', shieldLast: 'Last scan completed 2 min ago.', threats: 'threats', files: 'files', offline: 'offline-first', note1: 'Explainable by design', note1p: 'Every AI Shield decision can be understood and checked.', note2: 'Private by default', note2p: 'Your data stays on your device whenever possible.', note3: 'Fast when it matters', note3p: 'Protection works in the background without eating performance.',
    ecosystemEyebrow: 'THE AURORA ECOSYSTEM', ecosystemTitle: 'Built around<br /><em>your momentum.</em>', ecosystemDesc: 'Three layers working as one: play, work and protection — in the rhythm of your day.', card1: 'A game center<br /><em>that knows you.</em>', card1p: 'Bring your library, goals and modes into one calm command center.', card1link: 'Open the play layer <span>↗</span>', card2: 'Workspaces<br /><em>that breathe.</em>', card2p: 'Switch contexts with one gesture, not ten windows.', card3: 'Security<br /><em>without the noise.</em>', card3p: 'Smart protection explains what is happening without slowing you down.',
    labEyebrow: 'THE AURORA LAYER', labTitle: 'Feel the system<br /><em>in three dimensions.</em>', labDesc: 'AuroraOS does not just look deep — it helps you see system state, context and the next move.', labLink: 'Explore the Aurora layer <span>↗</span>', labCursor: 'MOVE TO EXPLORE',
    visionEyebrow: 'MADE BY AURORA CORPORATION', visionTitle: 'Less friction.<br /><em>More you.</em>', visionDesc: 'We are building an OS where technology gets quieter and possibility gets louder.', visionButton: 'Be part of Aurora <span>↗</span>', finalEyebrow: 'THE FIRST LIGHT IS NEAR', finalTitle: 'Ready when<br /><em>you are.</em>', finalDesc: 'Leave your email and we will send an invite when the next preview wave opens.', finalButton: 'Get an invitation <span>↗</span>', footerNote: 'A new operating system for the way forward.', privacy: 'Privacy', contact: 'Contact', modalClose: 'Close', modalEyebrow: 'AURORAOS / PRIVATE PREVIEW', modalTitle: 'Meet us<br /><em>at the start.</em>', modalDesc: 'Leave your email and we will send an invitation to the next testing wave.', emailLabel: 'Your email', submit: 'Send request <span>↗</span>', submitted: 'Request sent ✓', success: 'Done — we will be in touch first.',
  },
};

const langNodes = {
  headerCta: '.header-cta', navSystem: '.main-nav a:nth-child(1)', navNeivum: '.main-nav a:nth-child(2)', navSecurity: '.main-nav a:nth-child(3)', navEcosystem: '.main-nav a:nth-child(4)', navLab: '.main-nav a:nth-child(5)', navVision: '.main-nav a:nth-child(6)', heroEyebrow: '.hero .eyebrow', heroTitle: '.hero h1', heroLede: '.hero-lede', heroPrimary: '.hero-actions .button-primary', heroSecondary: '.hero-actions .text-link', heroProof: '.hero-proof > span:last-child', signal1: '.signal-row > span:nth-child(1)', signal2: '.signal-row > span:nth-child(2)', signal3: '.signal-row > span:nth-child(3)', signal4: '.signal-row > span:nth-child(4)', systemEyebrow: '#system .section-heading .eyebrow', systemTitle: '#system .section-heading h2', systemDesc: '#system .section-heading > p:last-child', modeMore: '.mode-panel-copy .text-link', optimized: '.visual-header .pill', neivumCaption: '.neivum-caption small', neivumEyebrow: '.neivum-copy .eyebrow', neivumTitle: '.neivum-copy h2', neivumDesc: '.neivum-copy > p', contextAware: '.chat-top small', chatMessage: '.chat-message p', chatYes: '.chat-actions button:first-child', chatNo: '.chat-actions button:last-child', securityEyebrow: '#security .section-heading .eyebrow', securityTitle: '#security .section-heading h2', securityDesc: '#security .section-heading > p:last-child', shieldActive: '.shield-card .muted-label', allClear: '.shield-card h3', shieldLast: '.shield-card p', note1: '.security-notes article:nth-child(1) h4', note1p: '.security-notes article:nth-child(1) p', note2: '.security-notes article:nth-child(2) h4', note2p: '.security-notes article:nth-child(2) p', note3: '.security-notes article:nth-child(3) h4', note3p: '.security-notes article:nth-child(3) p', ecosystemEyebrow: '.ecosystem-heading .eyebrow', ecosystemTitle: '.ecosystem-heading h2', ecosystemDesc: '.ecosystem-heading > p', card1: '.ecosystem-card-wide h3', card1p: '.ecosystem-card-wide p', card1link: '.ecosystem-card-wide .text-link', card2: '.ecosystem-card-tall h3', card2p: '.ecosystem-card-tall p', card3: '.ecosystem-card-security h3', card3p: '.ecosystem-card-security p', labEyebrow: '.three-d-copy .eyebrow', labTitle: '.three-d-copy h2', labDesc: '.three-d-copy > p', labLink: '.three-d-copy .text-link', labCursor: '.scene-cursor span', visionEyebrow: '.vision-copy .eyebrow', visionTitle: '.vision-copy h2', visionDesc: '.vision-copy > p', visionButton: '.vision-copy .button', finalEyebrow: '.final-cta .eyebrow', finalTitle: '.final-cta h2', finalDesc: '.final-cta > p', finalButton: '.final-cta .button', footerNote: '.footer-note', privacy: '.footer-legal a:nth-of-type(1)', contact: '.footer-legal a:nth-of-type(2)', modalClose: '.modal-close', modalEyebrow: '.modal-card .eyebrow', modalTitle: '#modal-title', modalDesc: '.modal-card > p:not(.eyebrow):not(.form-success)', emailLabel: '.modal-card label span', submit: '#access-form button', success: '.form-success'
};

let currentLang = localStorage.getItem('aurora-lang') || 'ru';
if (!translations[currentLang]) currentLang = 'ru';
let currentMode = 'play';
const modeLabels = { ru: ['Игровой режим', 'Режим создания', 'Режим фокуса'], en: ['Play mode', 'Create mode', 'Focus mode'] };
const setMode = (mode = currentMode) => {
  currentMode = mode;
  const data = modeData[currentLang][mode];
  const kicker = document.querySelector('#mode-kicker');
  const title = document.querySelector('#mode-title');
  const description = document.querySelector('#mode-description');
  const list = document.querySelector('#mode-list');
  if (!kicker || !title || !description || !list) return;
  kicker.textContent = data.kicker;
  title.innerHTML = data.title;
  description.textContent = data.description;
  list.innerHTML = data.list.map((item) => `<li>${item}</li>`).join('');
};
const applyLanguage = (lang) => {
  currentLang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem('aurora-lang', lang);
  const dictionary = translations[lang];
  Object.entries(langNodes).forEach(([key, selector]) => { const element = document.querySelector(selector); if (element && dictionary[key]) element.innerHTML = dictionary[key]; });
  document.querySelectorAll('.mode-tab').forEach((tab, index) => { tab.innerHTML = `<span>0${index + 1}</span>${modeLabels[lang][index]}`; });
  document.querySelectorAll('.lang-button').forEach((button) => { const active = button.dataset.lang === lang; button.classList.toggle('active', active); button.setAttribute('aria-pressed', active); });
  document.querySelector('.modal-close')?.setAttribute('aria-label', dictionary.modalClose);
  document.querySelector('meta[name="description"]')?.setAttribute('content', lang === 'ru' ? 'AuroraOS — операционная система для игр, работы и спокойного цифрового пространства. Проект Aurora Corporation.' : 'AuroraOS — an operating system for play, work and calm digital space. A project by Aurora Corporation.');
  document.title = lang === 'ru' ? 'AuroraOS — Играй на полную' : 'AuroraOS — Play in full color';
  setMode(currentMode);
};
document.querySelectorAll('.lang-button').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));

const tabs = document.querySelectorAll('.mode-tab');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((item) => { item.classList.remove('active'); item.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
  setMode(tab.dataset.mode);
}));

const modal = document.querySelector('.modal');
const openModal = () => { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); modal.querySelector('input')?.focus(); };
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
document.querySelectorAll('.js-open-modal').forEach((button) => button.addEventListener('click', openModal));
document.querySelector('.modal-close')?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
document.querySelector('#access-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button');
  button.disabled = true;
  button.innerHTML = translations[currentLang].submitted;
  document.querySelector('.form-success').textContent = translations[currentLang].success;
  document.querySelector('.form-success').classList.add('visible');
});

applyLanguage(currentLang);
document.querySelectorAll('[data-tilt]').forEach((element) => {
  element.addEventListener('pointermove', (event) => {
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    element.style.setProperty('--tilt-x', `${(y * -8).toFixed(2)}deg`);
    element.style.setProperty('--tilt-y', `${(x * 10).toFixed(2)}deg`);
    element.style.setProperty('--tilt-z', `${(x * y * -4).toFixed(2)}deg`);
  });
  element.addEventListener('pointerleave', () => {
    element.style.setProperty('--tilt-x', '0deg');
    element.style.setProperty('--tilt-y', '0deg');
    element.style.setProperty('--tilt-z', '0deg');
  });
});
const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.style.animationPlayState = 'running'; revealObserver.unobserve(entry.target); } }), { threshold: 0.14 }) : null;
document.querySelectorAll('.reveal').forEach((el) => { el.style.animationPlayState = 'paused'; revealObserver ? revealObserver.observe(el) : (el.style.animationPlayState = 'running'); });
