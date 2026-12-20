import { categories, projects, projectsIn } from './projects.js';
import { certificates, homeCount } from './certificates.js';
import { playHomeMotion, playLaptopMotion, closeLaptop } from './motion.js';

const $ = selector => document.querySelector(selector);
const home = $('#home-view');
const desktop = $('#projects-view');
const certificateView = $('#certificates-view');
const certificateWindow = $('#certificate-dialog');
const folders = $('#folders');
const filters = $('#filters');
const projectWindow = $('#project-dialog');
const recycle = $('#recycle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let category = 'All';
let previousPage;
let lastDesktopScroll = 0;
let restoreProject;

function element(tag, text, className) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function screenChange() {
  const page = location.hash === '#projects' ? 'projects'
    : location.hash === '#certificates' && certificates.length > homeCount ? 'certificates' : 'home';
  if (page === previousPage) return;
  const leaving = previousPage;
  function update() {
    for (const dialog of [projectWindow, recycle, certificateWindow]) if (dialog.open) dialog.close();
    home.hidden = page !== 'home';
    desktop.hidden = page !== 'projects';
    certificateView.hidden = page !== 'certificates';
    if (page === 'projects') playLaptopMotion();
    if (page === 'home') playHomeMotion();
    document.title = { projects: 'Projects | Armaan Khan', certificates: 'Certificates | Armaan Khan', home: 'Armaan Khan — Portfolio' }[page];
    if (leaving !== undefined || page !== 'home') {
      const heading = $({ projects: '#projects-heading', certificates: '#certificates-view-heading', home: '#hero-name' }[page]);
      heading.focus({ preventScroll: true });
      if (page === 'home' && leaving === 'certificates') $('.certificates').scrollIntoView({ block: 'start' });
      else window.scrollTo(0, page === 'projects' ? lastDesktopScroll : 0);
    }
    previousPage = page;
  }
  if (document.startViewTransition && previousPage !== undefined && !reducedMotion.matches) {
    document.startViewTransition(update);
  } else {
    update();
  }
}
let navigating = false;
async function navigate(hash) {
  if (navigating) return;
  if (location.hash === hash) return;
  navigating = true;
  if (hash === '#home' && previousPage === 'projects') await closeLaptop();
  history.pushState(null, '', hash);
  screenChange();
  navigating = false;
}
$('#open-projects').addEventListener('click', () => {
  lastDesktopScroll = 0;
  navigate('#projects');
});
document.querySelectorAll('[data-home]').forEach(button => button.addEventListener('click', () => navigate('#home')));
$('#open-certificates').addEventListener('click', () => navigate('#certificates'));
window.addEventListener('popstate', screenChange);
window.addEventListener('hashchange', screenChange);

// Certificates on a clothesline. Each line sags in the middle; hangers follow the curve.
function certificateCard(certificate) {
  const card = element('div', '', 'cert');
  card.style.setProperty('--c', certificate.color);
  if (certificate.image) {
    const image = element('img');
    image.src = certificate.image;
    image.alt = '';
    image.loading = 'lazy';
    card.append(image);
    return card;
  }
  const inner = element('div', '', 'cert-in');
  inner.append(
    element('span', certificate.kind || 'Certificate', 'cert-k'),
    element('span', 'this certifies that', 'cert-pre'),
    element('span', 'Armaan Khan', 'cert-n'),
    element('span', 'has completed', 'cert-pre'),
    element('b', certificate.title, 'cert-t'),
    element('span', [certificate.issuer, certificate.code].filter(Boolean).join(' · '), 'cert-i'),
  );
  card.append(inner, element('span', '', 'cert-seal'));
  return card;
}
function clothesline(list, sag, scrolling = false) {
  const line = element('div', '', scrolling ? 'line is-scroll' : 'line');
  line.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2 Q 50 ${2 + sag * 2} 100 2" fill="none" stroke="#efe3c4" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`);
  const hangers = element('ul', '', 'hangers');
  list.forEach((certificate, index) => {
    const t = (index + .5) / list.length;
    const item = element('li', '', 'hanger');
    item.style.setProperty('--y', Math.round(10 + sag * 4 * t * (1 - t)) + 'px');
    item.style.setProperty('--d', (index * -.9).toFixed(1) + 's');
    if (!scrolling) item.style.setProperty('--w', list.length > 3 ? '21%' : '27%');
    const button = element('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Open certificate: ' + certificate.title);
    button.append(certificateCard(certificate));
    button.addEventListener('click', () => openCertificate(certificate));
    item.append(element('span', '', 'peg'), button, element('span', certificate.title, 'tag'));
    hangers.append(item);
  });
  line.append(hangers);
  return line;
}
function openCertificate(certificate) {
  $('#certificate-frame').replaceChildren(certificateCard(certificate));
  $('#certificate-title').textContent = certificate.title;
  const details = [['Result', certificate.result], ['Issuer', certificate.issuer], ['Team', certificate.team], ['Code', certificate.code], ['Issued', certificate.date], ['ID', certificate.credentialId], ['Skills', certificate.skills?.join(', ')]];
  $('#certificate-details').replaceChildren(...details.filter(([, value]) => value).flatMap(([label, value]) => [element('dt', label), element('dd', value, label === 'Result' ? 'cert-result' : '')]));
  const actions = [];
  if (certificate.verify) actions.push(actionLink('Verify credential ↗', certificate.verify, 'primary'));
  if (certificate.pdf) actions.push(actionLink('Open PDF ↗', certificate.pdf, certificate.verify ? 'secondary' : 'primary'));
  $('#certificate-actions').replaceChildren(...actions);
  certificateWindow.showModal();
}
$('#certificate-line').replaceWith(clothesline(certificates.slice(0, homeCount), 26));
$('#certificate-count').textContent = certificates.length;
$('#certificate-total').textContent = certificates.length;
$('#open-certificates').hidden = certificates.length <= homeCount;
// The full view hangs each group on its own lines under a taped label: hackathons first, then certifications and courses.
const certificateGroups = [
  { label: 'Hackathons', items: certificates.filter(certificate => certificate.kind === 'Hackathon') },
  { label: 'Certifications & Courses', items: certificates.filter(certificate => certificate.kind !== 'Hackathon') },
];
for (const { label, items } of certificateGroups) {
  if (!items.length) continue;
  const group = element('section', '', 'line-group');
  const heading = element('h2', label, 'line-label');
  heading.append(element('span', String(items.length), 'line-count'));
  group.append(heading);
  group.append(scrollingLine(label, clothesline(items, 22, true)));
  $('#certificate-wall').append(group);
}

// One sideways-scrolling line per group, with arrows and a hint that show only while there is more to see.
function scrollingLine(label, line) {
  const scroller = element('div', '', 'line-scroller');
  const viewport = element('div', '', 'line-viewport');
  viewport.tabIndex = 0;
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', label + ' certificates, scroll sideways for more');
  viewport.append(line);
  const arrow = (direction, text) => {
    const button = element('button', text, 'line-arrow ' + direction);
    button.type = 'button';
    button.setAttribute('aria-label', (direction === 'prev' ? 'Previous ' : 'More ') + label.toLowerCase());
    button.addEventListener('click', () => viewport.scrollBy({ left: (direction === 'prev' ? -1 : 1) * viewport.clientWidth * .8, behavior: reducedMotion.matches ? 'auto' : 'smooth' }));
    return button;
  };
  const prev = arrow('prev', '‹');
  const next = arrow('next', '›');
  const hint = element('p', '', 'line-hint');
  hint.setAttribute('aria-hidden', 'true');
  function update() {
    const max = viewport.scrollWidth - viewport.clientWidth;
    const canLeft = viewport.scrollLeft > 4;
    const canRight = viewport.scrollLeft < max - 4;
    prev.hidden = !canLeft;
    next.hidden = !canRight;
    scroller.classList.toggle('can-left', canLeft);
    scroller.classList.toggle('can-right', canRight);
    hint.hidden = max <= 4;
    hint.textContent = canRight ? 'scroll for more →' : '← scroll back';
  }
  viewport.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(viewport);
  scroller.append(prev, viewport, next, hint);
  return scroller;
}

screenChange();

$('#project-count').textContent = projects.length;
for (const project of projects) {
  const dot = element('span', project.name);
  dot.style.setProperty('--dot', project.color);
  $('#project-preview').append(dot);
}

for (const item of categories) {
  const button = element('button', item, 'bevel');
  button.type = 'button';
  button.setAttribute('aria-pressed', String(item === category));
  button.addEventListener('click', () => {
    category = item;
    for (const filter of filters.children) filter.setAttribute('aria-pressed', String(filter === button));
    renderFolders();
  });
  filters.append(button);
}

function renderFolders() {
  folders.replaceChildren(...projectsIn(category).map(project => {
    const button = element('button', '', 'folder');
    button.type = 'button';
    button.setAttribute('aria-label', 'Open project folder: ' + project.name);
    const icon = element('span', '', 'folder-icon');
    const image = element('img');
    image.src = 'assets/folder.svg';
    image.alt = '';
    icon.append(image);
    if (project.badge) icon.append(element('span', project.badge, 'file-badge'));
    button.append(icon, element('span', project.name), element('small', project.category));
    button.addEventListener('click', () => openProject(project));
    const item = element('li');
    item.append(button);
    return item;
  }));
}
renderFolders();

function actionLink(label, href, style) {
  const link = element('a', label, 'button ' + style);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

function openProject(project) {
  restoreProject?.remove();
  restoreProject = undefined;
  projectWindow.classList.remove('maximized');
  $('#maximize').setAttribute('aria-label', 'Maximize');
  $('#window-name').textContent = project.name + '.exe';
  $('#window-category').textContent = project.category;
  $('#window-meta').textContent = project.meta;
  $('#dialog-title').textContent = project.name;
  $('#dialog-tagline').textContent = project.tagline;
  $('#dialog-description').textContent = project.description;
  $('#dialog-highlights').replaceChildren(...project.highlights.map(text => element('li', text)));
  $('#dialog-tech').replaceChildren(...project.tech.map(text => element('li', text)));
  const actions = [];
  if (project.download) actions.push(actionLink('↓ ' + project.download.label, project.download.url, 'primary'));
  if (project.live) actions.push(actionLink('Launch Build ↗', project.live, 'primary'));
  actions.push(actionLink('Source Code ↗', project.repo, project.live ? 'secondary' : 'primary'));
  const close = element('button', 'Close', 'button dialog-close');
  close.type = 'button';
  close.addEventListener('click', () => projectWindow.close());
  $('#window-actions').replaceChildren(...actions, close);
  projectWindow.showModal();
  $('.window-content').scrollTop = 0;
}

$('#maximize').addEventListener('click', event => {
  const full = projectWindow.classList.toggle('maximized');
  event.currentTarget.setAttribute('aria-label', full ? 'Restore window size' : 'Maximize');
});
$('#minimize').addEventListener('click', () => {
  projectWindow.close();
  restoreProject = element('button', '▣ ' + $('#window-name').textContent, 'bevel restore-project');
  restoreProject.type = 'button';
  restoreProject.addEventListener('click', () => {
    projectWindow.showModal();
    restoreProject.remove();
    restoreProject = undefined;
  });
  $('.task').after(restoreProject);
  restoreProject.focus();
});
$('#trash').addEventListener('click', () => recycle.showModal());
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
}));

const clock = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });
function showTime() {
  const now = new Date();
  document.querySelectorAll('.clock').forEach(time => {
    time.textContent = clock.format(now);
    time.dateTime = now.toISOString();
  });
}
showTime();
setInterval(showTime, 1000);


// Résumé printer: PRINT feeds the page out of the slot while the screen counts up; CLEAR pulls it back in.
const printer = $('#resume-printer');
const printToggle = $('#print-toggle');
const printerLcd = $('#printer-lcd');
const resumeSheet = $('#resume-paper');
const resumeImage = resumeSheet.querySelector('img');
let printProgress;
function setPrinter(open) {
  printer.classList.toggle('is-open', open);
  printToggle.setAttribute('aria-expanded', String(open));
  printToggle.textContent = open ? '✕ CLEAR' : '🖨 PRINT';
  clearInterval(printProgress);
  if (open && !reducedMotion.matches) {
    let percent = 0;
    printerLcd.textContent = 'PRINTING… 0%';
    printProgress = setInterval(() => {
      percent = Math.min(100, percent + 5);
      printerLcd.textContent = percent < 100 ? `PRINTING… ${percent}%` : 'DONE · 1 PAGE';
      if (percent >= 100) clearInterval(printProgress);
    }, 65);
  } else {
    printerLcd.textContent = open ? 'DONE · 1 PAGE' : 'READY · RESUME.PDF';
  }
  // Animate between fixed heights, then let the printed page follow its image when the window resizes.
  resumeSheet.style.height = resumeSheet.offsetHeight + 'px';
  void resumeSheet.offsetHeight;
  resumeSheet.style.height = open ? resumeSheet.scrollHeight + 'px' : '0px';
  if (reducedMotion.matches) resumeSheet.style.height = open ? 'auto' : '0px';
  if (!open) printer.scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
}
resumeSheet.addEventListener('transitionend', event => {
  if (event.propertyName === 'height' && printer.classList.contains('is-open')) resumeSheet.style.height = 'auto';
});
// The page is hidden until printed, so start loading it as soon as someone heads for the printer.
const preloadResume = () => { resumeImage.loading = 'eager'; };
printer.addEventListener('pointerenter', preloadResume, { once: true });
printToggle.addEventListener('focus', preloadResume, { once: true });
printToggle.addEventListener('click', event => {
  event.stopPropagation();
  setPrinter(!printer.classList.contains('is-open'));
});
$('.printer-body').addEventListener('click', event => {
  if (!event.target.closest('a, button') && !printer.classList.contains('is-open')) setPrinter(true);
});
