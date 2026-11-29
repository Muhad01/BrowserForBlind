import { DCLogic } from '@/lib/dc';
import { currentSession, sessionTasks, fmtTime } from '@/lib/store';
import { runCommand, stopTask } from '@/lib/agent';
import { listen, speak, stopSpeaking, speechRecognitionSupported } from '@/lib/speech';

var SUGGESTIONS = [
  'Find a black backpack under $50 and add the cheapest to my cart',
  'Read me the summary of the Indus Valley Civilisation',
  'What’s on this page?',
  'Sign in to the demo store',
  'Delete the old items from my wishlist',
  'Buy a water bottle under $20'
];

export default class Component extends DCLogic {
  componentDidMount() {
    var self = this;
    if (!this.props.theme) {
      try {
        var t = window.localStorage.getItem('cight-theme');
        if (t === 'dark' || t === 'light') this.setState({ theme: t });
      } catch (e) {}
    }
    if (this.props.new) setTimeout(function () { var el = document.getElementById('cmd'); if (el) el.focus(); }, 50);
    this._onKey = function (e) {
      var tag = (e.target && e.target.tagName) || '';
      var typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (e.key === 'Escape') { var a = self.activeTask(); if (a) stopTask(a.id); }
      else if (e.altKey && (e.key === 'd' || e.key === 'D')) { e.preventDefault(); self.router && self.router.push('/describe'); }
      else if (e.altKey && (e.key === 'r' || e.key === 'R')) { e.preventDefault(); self.repeatLast(); }
      else if (e.key === ' ' && !typing && tag !== 'BUTTON' && tag !== 'A') { e.preventDefault(); self.micPress(); }
    };
    window.addEventListener('keydown', this._onKey);
  }
  componentWillUnmount() {
    clearInterval(this._poll);
    window.removeEventListener('keydown', this._onKey);
    if (this._rec) this._rec.stop();
  }
  session() { return this.app ? currentSession(this.app) : null; }
  tasks() { var s = this.session(); return s ? sessionTasks(this.app, s.id) : []; }
  activeTask() {
    return this.tasks().filter(function (t) { return t.status === 'running' || t.status === 'awaiting' || t.status === 'paused'; })[0] || null;
  }
  lastCightText() {
    var msgs = [];
    this.tasks().forEach(function (t) { t.messages.forEach(function (m) { if (m.role === 'cight') msgs.push(m.text); }); });
    return msgs[msgs.length - 1] || '';
  }
  repeatLast() {
    var text = this.lastCightText();
    if (text) this.speakNow(text);
  }
  speakNow(text) {
    var self = this;
    var ok = speak(text, { force: true, onEnd: function () { if ((self.state || {}).voice === 'speaking') self.setState({ voice: 'idle' }); } });
    if (ok) this.setState({ voice: 'speaking', spoken: text });
  }
  submit(text, source) {
    var self = this;
    if (!text || !text.trim()) return;
    this.setState({ voice: 'processing', heard: text, cmd: '' });
    runCommand(text, source);
    clearInterval(this._poll);
    var started = Date.now();
    this._poll = setInterval(function () {
      var synth = window.speechSynthesis;
      var speaking = synth && synth.speaking;
      var cur = (self.state || {}).voice;
      if (cur === 'listening' || cur === 'micError') { clearInterval(self._poll); return; }
      if (Date.now() - started < 900) return;
      if (speaking) { if (cur !== 'speaking') self.setState({ voice: 'speaking', spoken: self.lastCightText() }); }
      else { self.setState({ voice: 'idle' }); clearInterval(self._poll); }
    }, 400);
  }
  micPress() {
    var self = this;
    var voice = (this.state || {}).voice || this.props.voiceState || 'idle';
    if (voice === 'listening') { if (this._rec) this._rec.stop(); else this.setState({ voice: 'idle' }); return; }
    if (voice === 'speaking') { stopSpeaking(); this.setState({ voice: 'idle' }); return; }
    if (voice === 'processing') return;
    if (!speechRecognitionSupported()) {
      this.setState({ voice: 'micError', micError: 'Voice input isn’t available in this browser. Chrome and Edge support it — or type your command below.' });
      return;
    }
    stopSpeaking();
    this.setState({ voice: 'listening', transcript: '' });
    this._rec = listen({
      onInterim: function (text) { self.setState({ transcript: text }); },
      onFinal: function (text) { self._rec = null; self.submit(text, 'voice'); },
      onError: function (reason) {
        self._rec = null;
        if (reason === 'denied') self.setState({ voice: 'micError', micError: 'Your browser blocked the microphone. Allow it in the site settings next to the address bar, then press the microphone to try again — or type your command below.' });
        else if (reason === 'nothing') self.setState({ voice: 'idle' });
        else self.setState({ voice: 'micError', micError: 'I couldn’t hear anything. Check your microphone and try again, or type your command below.' });
      }
    });
    if (!this._rec) this.setState({ voice: 'micError', micError: 'The microphone could not be started. Try again, or type your command below.' });
  }
  renderVals() {
    var s = this.state || {};
    var self = this;
    var theme = s.theme || this.props.theme || this.storedTheme || 'light';
    var voice = s.voice || this.props.voiceState || 'idle';
    var session = this.session();
    var tasks = this.tasks();
    var task = tasks[tasks.length - 1] || null;
    var active = this.activeTask();

    var labels = {
      idle: 'Ready',
      listening: 'Listening… press the microphone when you are done',
      processing: 'Working out the next step',
      speaking: 'Speaking · press to stop',
      micError: 'Microphone unavailable'
    };
    var micLabels = {
      idle: 'Start listening',
      listening: 'Stop listening and send',
      processing: 'Processing your command',
      speaking: 'Stop speaking',
      micError: 'Try the microphone again'
    };

    var blocks = tasks.map(function (t) {
      var intro = t.messages.filter(function (m) { return m.role === 'cight'; })[0];
      var later = t.messages.filter(function (m) { return m.role !== 'user' && m !== intro; });
      var started = t.steps.filter(function (x) { return x.status !== 'pending'; });
      var doneCount = t.steps.filter(function (x) { return x.status === 'done'; }).length;
      return {
        id: t.id,
        userText: t.command,
        userMeta: (t.source === 'voice' ? 'You said · ' : 'You typed · ') + fmtTime(t.createdAt),
        isVoice: t.source === 'voice',
        introText: intro ? intro.text : '',
        introAt: intro ? fmtTime(intro.at) : '',
        hasActions: started.length > 0,
        actionsSummary: doneCount + ' done' + (t.retries ? ' · ' + t.retries + ' retried' : '') + ' · all allowed by safety check',
        actions: started.map(function (x) {
          return {
            isOk: x.status === 'done', isFail: x.status === 'failed' || x.status === 'cancelled', isRun: x.status === 'running',
            action: x.action, target: x.target
          };
        }),
        later: later.map(function (m) {
          return {
            id: m.id, text: m.text, at: fmtTime(m.at), isNotice: m.role === 'notice', isMsg: m.role !== 'notice',
            hasLink: !!m.link, href: m.link ? m.link.href : '', linkLabel: m.link ? m.link.label : '',
            isWarn: m.tone === 'warn',
            readAgain: function () { self.speakNow(m.text); },
            restart: function () { self.submit(t.command, 'typed'); }
          };
        })
      };
    });

    var steps = task ? task.steps : [];
    var done = steps.filter(function (x) { return x.status === 'done'; }).length;
    var runningIdx = steps.findIndex(function (x) { return x.status === 'running'; });
    var progressText = !task ? 'No task yet'
      : task.status === 'completed' ? 'All ' + steps.length + ' steps done'
        : task.status === 'cancelled' ? 'Stopped at step ' + (Math.max(runningIdx, done) + 1)
          : task.status === 'failed' ? 'Failed at step ' + (done + 1)
            : done + ' of ' + steps.length + ' steps';
    var timeline = steps.map(function (x) {
      var waiting = x.status === 'running' && task.status === 'awaiting' ? 'Waiting for your approval'
        : x.status === 'running' && task.status === 'paused' ? 'Waiting for you' : 'In progress';
      return {
        id: x.id,
        cls: x.status === 'done' ? 'done' : x.status === 'running' ? 'now' : (x.status === 'failed' || x.status === 'cancelled') ? 'stopped' : '',
        isDone: x.status === 'done', isRun: x.status === 'running', isStop: x.status === 'failed' || x.status === 'cancelled',
        label: x.label,
        labelWeight: x.status === 'running' ? '600' : '500',
        labelColor: x.status === 'pending' ? 'var(--muted)' : 'var(--text)',
        sub: x.status === 'done' ? 'Done · ' + (x.note || fmtTime(x.at || task.createdAt))
          : x.status === 'running' ? waiting
            : x.status === 'failed' ? (x.error ? x.error.title : 'Failed')
              : x.status === 'cancelled' ? 'Cancelled' : 'Waiting',
        subColor: x.status === 'running' ? 'var(--accent-text)' : (x.status === 'failed' || x.status === 'cancelled') ? 'var(--err)' : 'var(--muted)'
      };
    });

    var page = task ? task.page : { kind: 'blank' };
    var picked = task && task.steps.some(function (x) { return x.kind === 'perception' && x.status === 'done'; });
    var chip = null;
    if (task) {
      chip = {
        running: { cls: 'chip-run', text: 'Running · step ' + Math.min(done + 1, steps.length) + ' of ' + steps.length, spin: true },
        awaiting: { cls: 'chip-run', text: 'Waiting for your approval' },
        paused: { cls: 'chip-run', text: 'Paused for you' },
        completed: { cls: 'chip-ok', text: 'Task completed' },
        failed: { cls: 'chip-err', text: 'Task failed' },
        cancelled: { cls: 'chip-err', text: 'Task cancelled' }
      }[task.status];
    }

    return {
      ready: !!this.app,
      theme: theme,
      isDark: theme === 'dark',
      isLight: theme !== 'dark',
      themeLabel: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      toggleTheme: function () {
        var n = theme === 'dark' ? 'light' : 'dark';
        self.setState({ theme: n });
        try { window.localStorage.setItem('cight-theme', n); } catch (e) {}
      },
      sessionTitle: session ? session.title : 'No session open',
      hasSession: !!session,
      sessionReady: session ? 'Session ready · your ' + session.profile.toLowerCase() + ' browser profile is loaded' : 'Say or type a command to start a new session',
      hasChip: !!chip, chipCls: chip ? chip.cls : '', chipText: chip ? chip.text : '', chipSpin: !!(chip && chip.spin),
      blocks: blocks,
      isEmpty: blocks.length === 0,
      suggestions: SUGGESTIONS.map(function (text) { return { text: text, run: function () { self.submit(text, 'typed'); } }; }),

      voice: voice,
      isIdle: voice === 'idle',
      isListening: voice === 'listening',
      isProcessing: voice === 'processing',
      isSpeaking: voice === 'speaking',
      isMicError: voice === 'micError',
      showMicIcon: voice !== 'speaking',
      showWave: voice !== 'processing',
      stateLabel: labels[voice],
      stateColor: voice === 'micError' ? 'var(--err)' : (voice === 'idle' || voice === 'processing' ? 'var(--muted)' : 'var(--accent-text)'),
      micLabel: micLabels[voice],
      micPressed: voice === 'listening' ? 'true' : 'false',
      micPress: function () { self.micPress(); },
      transcript: s.transcript || '',
      heard: s.heard || '',
      spoken: s.spoken || this.lastCightText(),
      micError: s.micError || 'Your browser blocked the microphone. Allow it in the site settings next to the address bar, then press the microphone to try again — or type your command below.',

      cmd: s.cmd || '',
      onCmd: function (e) { self.setState({ cmd: e.target.value }); },
      onCmdKey: function (e) { if (e.key === 'Enter') { e.preventDefault(); self.submit(e.target.value, 'typed'); } },
      send: function () { self.submit(s.cmd || '', 'typed'); },
      sendDisabled: !(s.cmd || '').trim(),
      stopTask: function () { if (active) stopTask(active.id); },
      stopDisabled: !active,

      url: task ? task.url : session ? session.url : 'about:blank',
      isProducts: page.kind === 'products',
      products: page.kind === 'products' ? page.items.map(function (p, i) { return { name: p.name, price: '$' + p.price, cls: picked && i === page.target ? 'prod target' : 'prod' }; }) : [],
      isArticle: page.kind === 'article' || page.kind === 'form',
      pageTitle: page.title || '',
      isBlank: page.kind === 'blank',
      figcaption: page.kind === 'products' ? (picked ? 'Search results — Controlled Demo Store. Highlighted: the item Cight picked.' : 'Search results — Controlled Demo Store.')
        : page.kind === 'blank' ? (task ? 'The page could not be shown.' : 'No page open yet. Say what you need to get started.')
          : (page.title || '') + ' — ' + (task ? task.website : ''),
      activeSince: session ? 'Active since ' + fmtTime(session.createdAt) : '—',
      profile: session ? session.profile + ' · restored' : '—',
      mode: !task ? 'Waiting for a command' : task.steps.every(function (x) { return x.kind === 'perception'; }) ? 'Page description' : 'Task execution',
      detailsHref: task ? '/task-detail?id=' + task.id : '/history',

      progressText: progressText,
      progressWidth: steps.length ? Math.round((done / steps.length) * 100) + '%' : '0%',
      progressNow: done,
      progressMax: steps.length,
      timeline: timeline,
      noTimeline: timeline.length === 0
    };
  }
}
