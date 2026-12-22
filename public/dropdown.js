// Keep the select as the focusable trigger and source of truth, including
// programmatic value changes, native validation and form resets.
(() => {
  // Single 24-unit line set for both the trigger and its options.
  const paths = {
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    building: 'M3 21h18M5 21V3h14v18M9 7h1m4 0h1M9 11h1m4 0h1M10 21v-6h4v6',
    code: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 4l-4 16',
    news: 'M3 5h18v14H3zM7 9h4v4H7zM15 9h2m-2 4h2M7 16h10',
    none: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M5 5l14 14',
    briefcase: 'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM8 7V3h8v4M2 12q10 4 20 0M12 13v3',
    userCheck: 'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 9l2 2 5-5',
    award: 'M18 8a6 6 0 1 1-12 0 6 6 0 1 1 12 0M8 13l-1 9 5-3 5 3-1-9',
    rocket: 'M7 13C11 4 16 2 22 2c0 6-2 11-11 15zM10 8H5l-3 5h5m9 1v5l-5 3v-5M6 16q-3 0-4 6 6-1 6-4M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
    trophy: 'M6 3h12v6a6 6 0 1 1-12 0zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v6M7 21h10',
    monitor: 'M2 4h20v13H2zM12 17v4M8 21h8M9 8l-3 3 3 2M15 8l3 3-3 2',
    shield: 'M12 2l9 4v6q-1 7-9 10-8-3-9-10V6zM8 12l3 3 5-6',
    data: 'M4 6a8 3 0 1 1 16 0 8 3 0 1 1-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
    chart: 'M3 3v18h18M8 16v-5m5 5V6m5 10V9',
    chip: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
    bolt: 'M14 2L4 14h7l-1 8 10-13h-7z',
    wrench: 'M14 4a6 6 0 0 0-4 8L3 19a2 2 0 0 0 3 3l7-7a6 6 0 0 0 8-8l-4 4-4-4 4-4z',
    robot: 'M4 7h16v13H4zM12 7V3H9M8 12v1m8-1v1M9 17h6M1 11v5m22-5v5',
    ruler: 'M3 21V3l18 18zM8 16v-3l3 3zM3 9h2m-2 4h2',
    flask: 'M8 3h8M10 3v7L3 20q0 1 1 1h16q1 0 1-1l-7-10V3M7 15h10',
    book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
    image: 'M3 3h18v18H3zM3 17l5-5 4 4 4-6 5 6M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
    school: 'M1 9l11-6 11 6-11 6zM6 12v6q6 4 12 0v-6M22 10v8',
    clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
    chat: 'M3 4h18v14H9l-6 4zM7 9h10m-10 4h6',
    check: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7',
    send: 'M22 2L2 10l9 3 3 9zM11 13L22 2'
  };
  const icons = new Map(Object.entries({
    'Campus Life': 'building', 'Student Project': 'code', Achievements: 'trophy', Updates: 'news',
    'Placement Offer': 'briefcase', 'New Internship / Role': 'userCheck', 'Certification Earned': 'award',
    'Project Launch': 'rocket', 'Campus Achievement': 'trophy',
    CSE: 'monitor', 'CSE-CYBER': 'shield', 'AI&DS': 'data', CSBS: 'chart', ECE: 'chip', EEE: 'bolt',
    MECH: 'wrench', MCT: 'robot', CIVIL: 'ruler', 'S&H': 'flask', PLACEMENT: 'briefcase',
    student: 'school', staff: 'book', admin: 'shield',
    Submitted: 'send', Shortlisted: 'userCheck', Interviewing: 'chat', Selected: 'check', Rejected: 'none',
    Internship: 'school', 'Full-time': 'briefcase', 'Part-time': 'clock', Freelance: 'monitor',
    './images/campus.jpg': 'building', './images/library.jpg': 'book', './images/placement-highlights.png': 'chart',
    './images/placement-banner.jpg': 'briefcase', './images/auditorium.jpg': 'school', './images/autonomous.webp': 'award'
  }));

  function optionIcon(select, value) {
    if (select.name === 'difficulty') return 'chart';
    if (select.name === 'count') return 'news';
    if (select.name === 'type') return { Mixed: 'grid', Technical: 'code', Behavioral: 'chat' }[value] || 'grid';
    if (select.id === 'pfFmUserId') return 'userCheck';
    if (!value && select.id === 'postCelebration') return 'none';
    if (!value && select.id === 'postImageSelect') return 'image';
    return icons.get(value) || (value ? 'robot' : 'grid');
  }

  // :checked follows native selection, even when a modal sets .value or resets.
  const iconStyles = document.createElement('style');
  iconStyles.textContent = Object.entries(paths).map(([key, path]) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
    return `.acet-select:has(option[data-icon="${key}"]:checked), #acet-options [data-icon="${key}"] {
      --option-icon: url("data:image/svg+xml,${encodeURIComponent(svg)}");
    }`;
  }).join('\n');
  document.head.append(iconStyles);
  const menu = document.createElement('div');
  menu.id = 'acet-options';
  menu.setAttribute('role', 'listbox');
  menu.hidden = true;
  document.body.append(menu);
  let active = null;
  let cursor = -1;

  function close() {
    if (!active) return;
    active.setAttribute('aria-expanded', 'false');
    active.removeAttribute('aria-activedescendant');
    active = null;
    menu.hidden = true;
    menu.replaceChildren();
  }

  function highlight(index) {
    const row = menu.children[index];
    if (!row || row.ariaDisabled === 'true') return;
    menu.children[cursor]?.classList.remove('highlight');
    cursor = index;
    row.classList.add('highlight');
    active.setAttribute('aria-activedescendant', row.id);
    if (row.offsetTop < menu.scrollTop) menu.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > menu.scrollTop + menu.clientHeight) {
      menu.scrollTop = row.offsetTop + row.offsetHeight - menu.clientHeight;
    }
  }

  function choose(index) {
    const select = active;
    if (!select || !select.options[index] || select.options[index].matches(':disabled')) return;
    close();
    select.focus({ preventScroll: true });
    if (index === select.selectedIndex) return;
    select.selectedIndex = index;
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function open(select) {
    close();
    if (select.matches(':disabled') || !select.options.length) return;
    select.focus({ preventScroll: true });
    active = select;
    cursor = -1;
    select.setAttribute('aria-expanded', 'true');
    for (const option of select.options) {
      const row = document.createElement('div');
      row.id = `acet-option-${option.index}`;
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', option.selected);
      row.setAttribute('aria-disabled', option.matches(':disabled'));
      if (option.dataset.icon) row.dataset.icon = option.dataset.icon;
      row.textContent = option.label;
      row.title = option.label;
      row.onclick = () => choose(option.index);
      menu.append(row);
    }
    const rect = select.getBoundingClientRect();
    const viewport = window.visualViewport;
    const top = viewport?.offsetTop || 0;
    const left = viewport?.offsetLeft || 0;
    const right = left + (viewport?.width || document.documentElement.clientWidth);
    const bottom = top + (viewport?.height || innerHeight);
    const below = bottom - rect.bottom - 12;
    const above = rect.top - top - 12;
    const available = right - left - 16;
    menu.style.minWidth = `${Math.min(Math.max(rect.width, 220), available)}px`;
    menu.style.maxWidth = `${Math.min(Math.max(rect.width, 380), available)}px`;
    menu.style.maxHeight = '280px';
    menu.hidden = false;
    const width = menu.offsetWidth;
    const up = below < Math.min(280, menu.scrollHeight + 2) && above > below;
    Object.assign(menu.style, {
      left: `${Math.max(left + 8, Math.min(rect.left, right - width - 8))}px`,
      top: up ? 'auto' : `${rect.bottom + 4}px`,
      bottom: up ? `${innerHeight - rect.top + 4}px` : 'auto',
      maxHeight: `${Math.min(280, up ? above : below)}px`
    });
    highlight(select.selectedIndex);
  }

  function enhance(select) {
    if (select.closest('.acet-select')) return;
    const wrap = document.createElement('div');
    wrap.className = 'acet-select';
    wrap.style.flex = select.style.flex;
    wrap.style.marginTop = select.style.marginTop;
    select.style.removeProperty('margin-top');
    select.before(wrap);
    wrap.append(select);
    if (!select.hasAttribute('data-no-icons')) {
      for (const option of select.options) option.dataset.icon = optionIcon(select, option.value);
    }
    select.setAttribute('aria-controls', menu.id);
    select.setAttribute('aria-expanded', 'false');
    // Pointer input goes through the wrapper to avoid a second, native popup.
    wrap.addEventListener('click', event => {
      event.preventDefault();
      if (active === select) close();
      else open(select);
    });
    select.addEventListener('keydown', event => {
      const key = event.key;
      if (key === 'Tab') return close();
      if (key === 'Escape' && !active) return;
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' ', 'Escape'].includes(key)) {
        if (active && key.length === 1) {
          event.preventDefault();
          highlight(Array.from(select.options).findIndex(o => !o.disabled && o.label.toLowerCase().startsWith(key.toLowerCase())));
        }
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (key === 'Escape') return close();
      if (key === 'Enter' || key === ' ') return active ? choose(cursor) : open(select);
      if (!active) open(select);
      const step = key === 'ArrowUp' || key === 'End' ? -1 : 1;
      let index = key === 'Home' ? 0 : key === 'End' ? select.length - 1 : cursor + step;
      while (select.options[index]?.matches(':disabled')) index += step;
      highlight(index);
    });
  }

  document.querySelectorAll('select').forEach(enhance);
  new MutationObserver(records => {
    if (active && (!active.isConnected || !active.getClientRects().length)) close();
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1 || !node.isConnected) continue;
        if (node.matches('select')) enhance(node);
        else node.querySelectorAll('select').forEach(enhance);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });

  document.addEventListener('pointerdown', event => {
    if (active && !menu.contains(event.target) && !active.parentElement.contains(event.target)) close();
  }, true);
  menu.addEventListener('mousedown', event => event.preventDefault());
  window.addEventListener('resize', close);
  window.addEventListener('scroll', event => {
    if (event.target !== menu) close();
  }, true);
})();
