/* Chat 演示站交互：会话切换 / 本地规则回复 / 架构图灯箱。
 * 全程纯前端，不发任何网络请求（图片为本地静态资源）。 */
(function () {
  'use strict';
  var D = window.CHAT_DATA;
  if (!D) return;

  var $ = function (id) { return document.getElementById(id); };
  var welcomeView = $('welcomeView'), chatView = $('chatView');
  var messages = $('messages'), sessionsBox = $('sessions');
  var overlay = $('overlay'), sidebar = $('sidebar');
  var currentSession = null;

  /* ---------- 渲染侧栏会话 ---------- */
  function renderSessions() {
    sessionsBox.innerHTML = '';
    D.sessions.forEach(function (s) {
      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'session' + (currentSession && currentSession.id === s.id ? ' active' : '');
      el.innerHTML = '<span class="sicon">◷</span><span class="stitle"></span>';
      el.querySelector('.stitle').textContent = s.title;
      el.addEventListener('click', function () { openSession(s, true); });
      sessionsBox.appendChild(el);
    });
    $('sessCount').textContent = D.sessions.length;
  }

  /* ---------- 欢迎页快捷卡片 + 图带 ---------- */
  function renderWelcome() {
    var qc = $('quickCards');
    D.quickCards.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'quick-card';
      b.innerHTML = '<span class="qc-icon"></span><div class="qc-title"></div><div class="qc-desc"></div>';
      b.querySelector('.qc-icon').textContent = c.icon;
      b.querySelector('.qc-title').textContent = c.title;
      b.querySelector('.qc-desc').textContent = c.desc;
      b.addEventListener('click', function () { startFromPrompt(c.prompt); });
      qc.appendChild(b);
    });
    var strip = $('diagramStrip');
    D.diagrams.forEach(function (d) {
      var el = document.createElement('div');
      el.className = 'ds-item';
      el.innerHTML = '<img loading="lazy" alt=""><div class="ds-label"><b></b><span></span></div>';
      var img = el.querySelector('img');
      img.src = d.thumb; img.alt = d.title;
      el.querySelector('b').textContent = d.id;
      el.querySelector('span').textContent = d.title;
      el.addEventListener('click', function () { openLightbox(d.full, d.title); });
      strip.appendChild(el);
    });
  }

  /* ---------- 本地规则匹配 ---------- */
  function matchDiagram(text) {
    var best = null, bestScore = 0;
    D.diagrams.forEach(function (d) {
      var score = 0;
      d.tags.forEach(function (tag) {
        if (text.indexOf(tag) >= 0) score += tag.length;
      });
      if (score > bestScore) { bestScore = score; best = d; }
    });
    return bestScore > 0 ? best : D.fallback;
  }

  /* ---------- 消息构造 ---------- */
  function addUser(text) {
    var wrap = document.createElement('div');
    wrap.className = 'msg user';
    wrap.innerHTML = '<div class="avatar">我</div><div class="msg-body"><div class="msg-name">我</div><div class="bubble"></div></div>';
    wrap.querySelector('.bubble').textContent = text;
    messages.appendChild(wrap);
    scrollBottom();
  }

  function addTyping() {
    var wrap = document.createElement('div');
    wrap.className = 'msg assistant typing-msg';
    wrap.innerHTML = '<div class="avatar">BM</div><div class="msg-body"><div class="msg-name">BM CommerceBrain</div><div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div></div>';
    messages.appendChild(wrap);
    scrollBottom();
    return wrap;
  }

  function addReply(typingEl, text, data) {
    typingEl.remove();
    var wrap = document.createElement('div');
    wrap.className = 'msg assistant';
    wrap.innerHTML = '<div class="avatar">BM</div><div class="msg-body"><div class="msg-name">BM CommerceBrain</div><div class="reply"><div class="reply-summary"></div><ul class="reply-points"></ul></div></div>';
    var reply = wrap.querySelector('.reply');
    reply.querySelector('.reply-summary').textContent = data.summary;
    var ul = reply.querySelector('.reply-points');
    (data.points || []).forEach(function (p) {
      var li = document.createElement('li'); li.textContent = p; ul.appendChild(li);
    });
    if (data.full) {
      var card = document.createElement('div');
      card.className = 'fig-card';
      card.innerHTML = '<img loading="lazy" alt=""><div class="fig-bar"><span class="fig-t"></span><span class="fig-h">点击放大 · 全屏查看 ↗</span></div>';
      var img = card.querySelector('img');
      img.src = data.thumb; img.alt = data.title;
      card.querySelector('.fig-t').textContent = '架构图 ' + data.id + ' · ' + data.title;
      card.addEventListener('click', function () { openLightbox(data.full, data.title); });
      reply.appendChild(card);
    }
    messages.appendChild(wrap);
    scrollBottom();
  }

  function scrollBottom() { messages.scrollTop = messages.scrollHeight; }

  /* ---------- 发送流程 ---------- */
  var busy = false;
  function send(text) {
    text = (text || '').trim();
    if (!text || busy) return;
    busy = true;
    if (welcomeView.hidden === false) {
      welcomeView.hidden = true; chatView.hidden = false;
    }
    addUser(text);
    var typing = addTyping();
    var data = matchDiagram(text);
    setTimeout(function () {
      addReply(typing, text, data);
      busy = false;
    }, 520 + Math.random() * 380);
  }

  function startFromPrompt(prompt) {
    currentSession = null;
    renderSessions();
    send(prompt);
  }

  function openSession(s, autoFirst) {
    currentSession = s;
    renderSessions();
    welcomeView.hidden = true; chatView.hidden = false;
    messages.innerHTML = '';
    closeSidebar();
    if (autoFirst && s.first) send(s.first);
  }

  function newChat() {
    currentSession = null;
    renderSessions();
    messages.innerHTML = '';
    chatView.hidden = true; welcomeView.hidden = false;
    $('welcomeInput').value = '';
    closeSidebar();
    welcomeView.scrollTop = 0;
  }

  /* ---------- 事件绑定 ---------- */
  function bindSend(inputId, btnId) {
    var input = $(inputId), btn = $(btnId);
    btn.addEventListener('click', function () {
      send(input.value); input.value = '';
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        send(input.value); input.value = '';
      }
    });
  }
  bindSend('welcomeInput', 'welcomeSend');
  bindSend('chatInput', 'chatSend');
  $('newChat').addEventListener('click', newChat);
  $('agentCard').addEventListener('click', newChat);

  function closeSidebar() { sidebar.classList.remove('open'); overlay.classList.remove('show'); }
  $('menuBtn').addEventListener('click', function () {
    sidebar.classList.add('open'); overlay.classList.add('show');
  });
  overlay.addEventListener('click', closeSidebar);

  /* ---------- 灯箱 ---------- */
  var lightbox = $('lightbox'), lbImg = $('lbImg');
  function openLightbox(src, title) {
    lbImg.src = src; lbImg.alt = title;
    $('lbTitle').textContent = title;
    lightbox.classList.add('open');
    document.body.classList.add('lb-open');
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.classList.remove('lb-open');
    lbImg.removeAttribute('src');
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
  }
  $('lbClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });
  $('lbFull').addEventListener('click', function () {
    var stage = $('lbStage');
    if (!document.fullscreenElement) {
      if (stage.requestFullscreen) stage.requestFullscreen().catch(function () {});
      else if (stage.webkitRequestFullscreen) stage.webkitRequestFullscreen();
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  });

  /* ---------- 初始化 ---------- */
  renderSessions();
  renderWelcome();
})();
