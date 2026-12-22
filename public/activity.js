// Synchronous, cached views render immediately. Use these only for pending requests.
let initialLoad = 'loading';
let profileFailed = false;
let chatPending = 0;
let failedChat = null;

function skeleton(view = 'rows') {
  const line = '<i></i><i></i><i></i>';
  const row = `<div class="sk-row"><b></b><div>${line}</div></div>`;
  const card = html => `<div class="sk-card">${html}</div>`;
  const cover = '<div class="sk-cover"></div>';
  const person = card(`<b></b>${line}`);
  const grid = (html, count) => `<div class="sk-grid">${html.repeat(count)}</div>`;
  const side = `<aside>${person}${card(row.repeat(3))}</aside>`;
  const layouts = {
    feed: `${side}<div>${card(row)}${card(cover + line)}${card(row + line)}</div><aside>${card(line + cover)}${card(row.repeat(3))}</aside>`,
    profile: `<div>${card(cover + '<b></b>' + line)}${card(row.repeat(3))}</div>${card(row.repeat(4))}`,
    network: `${card(row.repeat(6))}<div>${card(line)}${grid(person, 6)}</div>`,
    drives: `${side}<div>${card(line)}<div class="sk-grid">${card(row.repeat(4))}${card(row + line + line + line)}</div></div>`,
    'ai-agent': `<aside>${card(line)}${card(line.repeat(3))}</aside><div>${grid(card(row), 4)}${card(line + cover)}</div>`,
    admin: grid(card(row + line), 6),
    programmes: grid(card(line), 6),
    campus: grid(card(cover + line), 4),
    chat: row,
    rows: row.repeat(3)
  };
  return `<div class="loading-layout sk-${view}" role="status" aria-label="Loading">${layouts[view] || layouts.rows}</div>`;
}

function retryPanel(message, action) {
  return `<div class="retry-panel" role="alert">${escapeHtml(message)}
    <button type="button" class="btn btn-outline" onclick="${action}">Retry</button></div>`;
}

function loadingRoute() {
  const route = location.hash.split('/')[1]?.replace(/[^a-z-]/g, '') || 'feed';
  return ['user', 'mentor'].includes(route) ? 'profile' : route;
}

function initialContent(view) {
  return initialLoad === 'failed'
    ? retryPanel('Unable to load ACET Connect.', 'location.reload()')
    : skeleton(view);
}

function avatarHtml(user) {
  const initials = String(user.name || '').trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2);
  return `<span class="avatar-sm activity-avatar">${escapeHtml(initials)}
    ${user.avatarUrl ? `<img alt="" src="${escapeHtml(user.avatarUrl)}" onerror="this.remove()">` : ''}</span>`;
}

function activityDate(value, withTime = false) {
  const date = new Date(value);
  return !value || !Number.isFinite(date.getTime()) ? '' : date.toLocaleString(undefined, {
    dateStyle: 'medium', ...(withTime ? { timeStyle: 'short' } : {})
  });
}

function metricCards(entries) {
  return `<div class="metric-grid">${entries.map(([label, value]) =>
    `<div><span>${label}</span><strong>${escapeHtml(value ?? '—')}</strong></div>`).join('')}</div>`;
}

function analyticsContent(profile, tab) {
  const dash = profile.dashboard || {};
  const empty = text => `<p class="activity-empty">${text}</p>`;
  if (tab === 'views') {
    const viewers = dash.recentViewers || [];
    return metricCards([['Profile views', dash.profileViews], ['Connections', profile.connectionsCount], ['Followers', profile.followersCount]]) +
      `<h4>Recent viewers</h4>` + (viewers.map(viewer => {
        const member = networkUsers.find(user => user.id === viewer.id);
        const person = { ...viewer, ...member };
        const detail = [viewer.id ? roleLabelText(person) : 'Visitor', person.branch, activityDate(viewer.viewedAt, true)].filter(Boolean);
        return `<div class="activity-row">${avatarHtml(person)}
          <div><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(detail.join(' · '))}</small></div>
          ${viewer.id ? `<button class="btn btn-outline" onclick="closeAnalyticsModal(); viewUserProfile('${escapeJsAttr(viewer.id)}')">View Profile</button>` : ''}
        </div>`;
      }).join('') || empty('No recent profile viewers to show.'));
  }
  if (tab === 'posts') {
    const posts = allPosts.filter(post => post.ownerId
      ? [profile.id, profile.linkedUserId].includes(post.ownerId)
      : currentUser?.role === 'admin' && profileView === 'default');
    return metricCards([['Impressions', dash.postImpressions], ['Posts', dash.postsCount ?? posts.length], ['Likes', dash.totalLikes]]) +
      '<h4>Post performance</h4>' + (posts.map(post => {
        const date = notificationTime(post.createdAt || post.publishedAt || (/^\d{4}-\d\d-\d\d/.test(post.time) ? post.time : null), post.id);
        const impressions = (Number(post.impressions) || 0) + (Number(post.likes) || 0) + (post.comments || []).length;
        return `<div class="activity-row"><div><strong>${escapeHtml(post.category || 'Post')}</strong>
          <small class="post-preview">${escapeHtml(post.text || post.project?.title)}</small>
          <small>${escapeHtml(activityDate(date) || 'Date unavailable')}</small></div>
          <div class="impression-count"><strong>${impressions}</strong><small>Impressions</small></div></div>`;
      }).join('') || empty('No posts yet. Share a post to see its performance.')) +
      `<button class="btn btn-outline" onclick="closeAnalyticsModal(); navigateTo('feed')">Go to Home Feed</button>`;
  }
  const department = profile.branch || networkUsers.find(u => u.id === profile.id)?.branch ||
    (currentUser?.id === profile.id ? currentUser.branch : '');
  const details = [['Name', profile.name], ['Department', department]];
  return metricCards([['Search appearances', dash.searchAppearances]]) +
    (!dash.searchAppearances ? empty('No search appearances recorded yet.') : '') +
    '<h4>Searchable profile details</h4>' +
    (details.filter(([, value]) => value).map(([label, value]) =>
      `<div class="activity-row"><div><strong>${label}</strong><small>${escapeHtml(value)}</small></div></div>`).join('') ||
      empty('No profile details available.')) +
    (currentUser?.role === 'admin' && profileEditable ? `<button class="btn btn-outline" onclick="closeAnalyticsModal(); openProfileSectionModal('dashboard')">Admin: Adjust Analytics</button>` : '');
}

// Highlight text nodes only, never interpolated HTML or private account properties.
function highlightMatch(value, query) {
  const text = String(value ?? '');
  if (!query) return escapeHtml(text);
  const lower = text.toLowerCase();
  let start = 0;
  let html = '';
  for (let i = lower.indexOf(query); i >= 0; i = lower.indexOf(query, start)) {
    html += escapeHtml(text.slice(start, i)) + `<mark>${escapeHtml(text.slice(i, i + query.length))}</mark>`;
    start = i + query.length;
  }
  return html + escapeHtml(text.slice(start));
}

function searchResultsHtml(results, q, compact) {
  const mark = value => highlightMatch(value, q);
  const group = (name, items, template) => items.length
    ? `<section class="result-group"><h4>${name} (${items.length})</h4>${items.slice(0, compact ? 5 : items.length).map(template).join('')}</section>` : '';
  const row = (type, id, icon, title, detail, action) =>
    `<button type="button" class="result-row" data-type="${type}" data-id="${escapeHtml(id)}" onclick="openSearchResult(this)">
      ${icon}<span><strong>${mark(title)}</strong><small>${mark(detail)}</small></span><span>${action}</span></button>`;
  const people = group('People', results.usrMatches, u =>
    row('person', u.id, avatarHtml(u), u.name, [roleLabelText(u), u.branch].filter(Boolean).join(' · '), 'View Profile'));
  const jobs = group('Jobs', results.drvMatches, d =>
    row('job', d.id, studioIcon('briefcase'), `${d.role} · ${d.company}`, [d.location, d.package, ...(d.branches || [])].filter(Boolean).join(' · '), 'View Job'));
  const posts = group('Posts', results.postMatches, p => {
    const text = [p.project?.title, p.text, ...(p.project?.techStack || [])].filter(Boolean).join(' · ');
    const start = Math.max(0, text.toLowerCase().indexOf(q) - 28);
    return row('post', p.id, studioIcon('note'), [p.author, p.category].filter(Boolean).join(' · '),
      (start ? '…' : '') + text.slice(start, start + 110) + (text.length > start + 110 ? '…' : ''), 'View Post');
  });
  return people + jobs + posts;
}

function openSearchResult(button) {
  const { type, id } = button.dataset;
  closeSearchDropdown();
  searchQuery = '';
  searchFullPage = false;
  document.getElementById('globalSearch').value = '';
  document.getElementById('clearSearchBtn').style.display = 'none';
  if (type === 'person') return viewUserProfile(id);
  if (type === 'job') {
    selectedJobId = id;
    drivesViewMode = 'all';
    navigateTo('drives');
  } else {
    feedFilter = 'all';
    openPostFromActivity(id);
  }
}

function collectSearchMatches(q) {
  const matches = fields => fields.some(field => String(field ?? '').toLowerCase().includes(q));
  const users = currentUser ? [currentUser, ...networkUsers.filter(u => u.id !== currentUser.id)] : networkUsers;
  const usrMatches = users.map(({ id, name, role, branch, avatarUrl }) => ({ id, name, role, branch, avatarUrl }))
    .filter(u => matches([u.name, u.branch, roleLabelText(u)]));
  const drvMatches = allDrives.filter(d => matches([d.company, d.role, d.location, d.package, ...(d.branches || [])]));
  const postMatches = allPosts.filter(p => matches([p.author, p.text, p.category, p.project?.title, ...(p.project?.techStack || [])]));
  return { usrMatches, drvMatches, postMatches, total: usrMatches.length + drvMatches.length + postMatches.length };
}

function renderGlobalSearchBannerHtml(q) {
  const results = collectSearchMatches(q);
  return `<section class="card card-pad search-results">
    <div class="results-head"><strong>${results.total} results for “${escapeHtml(q)}”</strong>
      <button class="btn btn-outline" onclick="clearGlobalSearch()">Close</button></div>
    ${searchResultsHtml(results, q, false) || '<p class="activity-empty">No matching people, jobs or posts.</p>'}</section>`;
}

function closeSearchDropdown() {
  document.getElementById('searchDropdown').classList.remove('open');
  const input = document.getElementById('globalSearch');
  input.setAttribute('aria-expanded', 'false');
  input.removeAttribute('aria-activedescendant');
}

function renderSearchDropdown() {
  closeSearchDropdown();
  if (!searchQuery) return;
  const dd = document.getElementById('searchDropdown');
  if (initialLoad !== 'ready') dd.innerHTML = initialContent('rows');
  else {
    const results = collectSearchMatches(searchQuery);
    dd.innerHTML = results.total ? searchResultsHtml(results, searchQuery, true) +
      `<button class="btn btn-outline show-results" onclick="showSearchPage()">Show all ${results.total} results</button>`
      : '<p class="activity-empty">No matching people, jobs or posts.</p>';
    dd.querySelectorAll('button').forEach((button, index) => {
      button.id = `result-${index}`;
      button.setAttribute('role', 'option');
      button.setAttribute('aria-selected', 'false');
    });
  }
  dd.scrollTop = 0;
  dd.classList.add('open');
  document.getElementById('globalSearch').setAttribute('aria-expanded', 'true');
}

function showSearchPage() {
  searchFullPage = true;
  closeSearchDropdown();
  renderCurrentPage();
  window.scrollTo(0, 0);
}

function onSearchKey(e) {
  if (e.isComposing || !searchQuery || !['Escape', 'Enter', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
  e.preventDefault();
  e.stopPropagation();
  const dd = document.getElementById('searchDropdown');
  if (e.key === 'Escape') {
    if (dd.classList.contains('open')) closeSearchDropdown();
    else clearGlobalSearch();
    return;
  }
  if (!dd.classList.contains('open')) renderSearchDropdown();
  const items = [...dd.querySelectorAll('[role=option]')];
  const index = items.findIndex(item => item.getAttribute('aria-selected') === 'true');
  if (e.key === 'Enter') return index < 0 ? showSearchPage() : items[index].click();
  if (!items.length) return;
  items[index]?.setAttribute('aria-selected', 'false');
  const next = e.key === 'ArrowDown' ? (index + 1) % items.length : (index <= 0 ? items.length : index) - 1;
  items[next].setAttribute('aria-selected', 'true');
  e.target.setAttribute('aria-activedescendant', items[next].id);
  items[next].scrollIntoView({ block: 'nearest' });
}

let metricsState = 'ready';
function renderAnalyticsModal() {
  if (!profileData) return;
  const dash = profileData.dashboard || {};
  const tabs = [
    ['views', 'Profile Views', studioIcon('user'), dash.profileViews],
    ['posts', 'Post Impressions', studioIcon('note'), dash.postImpressions],
    ['search', 'Search Appearances', IC.search, dash.searchAppearances]
  ];
  document.getElementById('analyticsModalSub').textContent = profileData.name;
  document.getElementById('analyticsTabs').innerHTML = tabs.map(([id, label, icon, count]) =>
    `<button aria-pressed="${id === activeAnalyticsTab}" onclick="openAnalyticsModal('${id}')">
      ${icon}<span>${label}</span><strong>${escapeHtml(count ?? '—')}</strong></button>`).join('');
  const body = document.getElementById('analyticsBody');
  body.scrollTop = 0;
  body.innerHTML = metricsState === 'loading' ? skeleton('rows')
    : metricsState === 'failed' ? retryPanel('Metrics could not be refreshed.', 'refreshDashboardAnalytics()')
    : analyticsContent(profileData, activeAnalyticsTab);
}

function commentHtml(post, comment, depth = 0) {
  const author = currentUser && currentUser.id === comment.userId;
  const moderate = currentUser && (currentUser.id === post.ownerId || currentUser.role === 'admin');
  return `<article class="thread-comment" style="--depth:${Math.min(depth, 3)}" data-post="${escapeHtml(post.id)}" data-comment="${escapeHtml(comment.id)}">
    <header><strong>${escapeHtml(comment.user || 'ACET Member')}</strong>
      <small>${escapeHtml(activityDate(comment.createdAt))}${comment.editedAt ? ' · Edited' : ''}</small>
      <details><summary aria-label="Comment options">•••</summary><div>
        <button onclick="commentAction(this,'reply')">Reply</button>
        ${author ? `<button onclick="commentAction(this,'edit')">Edit</button>` : ''}
        ${author || moderate ? `<button onclick="commentAction(this,'delete')">Delete</button>` : ''}
      </div></details>
    </header>
    <div class="comment-text">${escapeHtml(comment.text)}</div>
    <button class="reply-link" onclick="commentAction(this,'reply')">Reply</button>
    <div class="comment-editor"></div></article>`;
}

function renderCommentsListHtml(post) {
  const comments = post.comments || [];
  if (!comments.length) return '<small>No comments yet. Write the first comment below.</small>';
  const children = new Map();
  const ids = new Set(comments.map(c => c.id).filter(Boolean));
  for (const c of comments) {
    const key = ids.has(c.parentId) ? c.parentId : null;
    if (!children.has(key)) children.set(key, []);
    children.get(key).push(c);
  }
  const stack = (children.get(null) || []).map(c => [c, 0]).reverse();
  let html = '';
  while (stack.length) {
    const [c, depth] = stack.pop();
    html += commentHtml(post, c, depth);
    const replies = children.get(c.id) || [];
    for (let i = replies.length - 1; i >= 0; i--) stack.push([replies[i], depth + 1]);
  }
  return html;
}

document.addEventListener('click', e => {
  document.querySelectorAll('.thread-comment details[open]').forEach(menu => {
    if (!menu.contains(e.target)) menu.open = false;
  });
});

function commentAction(button, action) {
  if (!requireSignedIn()) return;
  const row = button.closest('.thread-comment');
  const { post, comment } = row.dataset;
  row.querySelector('details').open = false;
  const editor = row.querySelector('.comment-editor');
  const original = row.querySelector('.comment-text');
  original.hidden = action === 'edit';
  if (action === 'cancel') {
    editor.replaceChildren();
    return;
  }
  const remove = action === 'delete';
  const label = remove ? 'Delete' : action === 'edit' ? 'Save' : 'Post reply';
  editor.innerHTML = `<form>${remove ? '<p>Delete this comment? Replies will stay visible.</p>'
    : `<textarea class="inp" aria-label="${action === 'edit' ? 'Edit comment' : 'Reply'}" required rows="3"></textarea>`}
    <div role="alert"></div><button class="btn ${remove ? 'btn-outline' : 'btn-primary'}">${label}</button>
    <button type="button" class="btn btn-ghost" onclick="commentAction(this,'cancel')">Cancel</button></form>`;
  const input = editor.querySelector('textarea');
  if (action === 'edit') input.value = original.textContent;
  input?.focus();
  editor.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const error = editor.querySelector('[role=alert]');
    const text = input?.value.trim();
    if (!remove && !text) {
      error.textContent = 'Enter a comment.';
      return;
    }
    const reply = action === 'reply';
    const url = `/api/posts/${encodeURIComponent(post)}/comment` + (reply ? '' : `/${encodeURIComponent(comment)}`);
    const buttons = editor.querySelectorAll('button');
    buttons.forEach(b => b.disabled = true);
    try {
      const res = await apiFetch(url, {
        method: reply ? 'POST' : remove ? 'DELETE' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: remove ? undefined : JSON.stringify(reply ? { text, parentId: comment } : { text })
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      const target = allPosts.find(p => p.id === post);
      if (target) target.comments = result.comments;
      openCommentPostIds.add(post);
      renderCurrentPage();
      if (currentPage === 'profile') loadProfileData(profileView, viewedUserId);
    } catch (err) {
      error.textContent = err.message || 'Unable to update comment.';
      buttons.forEach(b => b.disabled = false);
      buttons[0].textContent = 'Retry';
    }
  };
}
