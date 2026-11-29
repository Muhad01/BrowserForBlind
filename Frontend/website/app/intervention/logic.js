import { DCLogic } from '@/lib/dc';
import { findTask } from '@/lib/store';
import { resumeTask, stopTask } from '@/lib/agent';

export default class Component extends DCLogic {
  componentDidMount() {
    var self = this;
    if (!this.props.theme) {
      try {
        var t = window.localStorage.getItem('cight-theme');
        if (t === 'dark' || t === 'light') this.setState({ theme: t });
      } catch (e) {}
    }
    this._tick = setInterval(function () { self.setState({ now: Date.now() }); }, 1000);
    this._start = Date.now();
  }
  componentWillUnmount() { clearTimeout(this._t); clearInterval(this._tick); }
  task() {
    var app = this.app;
    if (!app) return null;
    if (this.props.task) return findTask(app, this.props.task);
    return app.tasks.filter(function (t) { return t.status === 'paused'; }).sort(function (a, b) { return b.createdAt - a.createdAt; })[0] || null;
  }
  renderVals() {
    var s = this.state || {};
    var self = this;
    var theme = s.theme || this.props.theme || this.storedTheme || 'light';
    var task = this.task();
    var kind = (task && task.intervention) || this.props.kind || 'captcha';
    var phase = s.phase || 'waiting';
    if (task && task.status !== 'paused' && phase === 'waiting') phase = task.status === 'cancelled' ? 'cancelled' : 'resumed';
    var step = task ? task.steps.find(function (x) { return x.status === 'running'; }) : null;
    var since = step && step.at ? step.at : (this._start || Date.now());
    var secs = Math.max(0, Math.round((Date.now() - since) / 1000));
    var code = s.code || ['', '', '', '', '', ''];
    var all = {
      captcha: {
        title: 'Please complete a security check',
        lead: 'The demo store wants to make sure a person is here. I don’t solve these checks, so I’ve paused and handed this step to you.',
        s1: 'Find the check on the page', s1d: 'I’ve brought the browser to the front and moved focus to the check. Your screen reader can read it from here.',
        s2: 'Choose the audio option if you need it', s2d: 'Look for a button called “Audio challenge”. Listen, then type what you hear.',
        url: 'demo-store.cight.local/checkout/verify',
        note: 'If the page changes in a way I don’t expect after the check, I’ll describe what I see and ask you what to do instead of carrying on.'
      },
      mfa: {
        title: 'Enter the code sent to your phone',
        lead: 'I signed you in with your saved password. The demo store now needs a one-time code, which only you can provide.',
        s1: 'Check your phone', s1d: 'A text with a 6-digit code was sent to the number ending in 21. (Demo: any six digits work.)',
        s2: 'Type the code into the page', s2d: 'Focus is already in the first box. Type the six digits, then press Verify.',
        url: 'demo-store.cight.local/login/verify',
        note: 'I never read or store one-time codes. If the code expires, ask the site to send a new one — I’ll wait.'
      }
    };
    var resume = function () {
      if (phase !== 'waiting') return;
      if (kind === 'mfa' && code.join('').length < 6) { self.setState({ hint: 'Enter all six digits first, then press Verify.' }); return; }
      if (kind === 'captcha' && !s.human) { self.setState({ hint: 'Tick “Confirm you’re a person” on the page first.' }); return; }
      self.setState({ phase: 'checking', hint: '' });
      clearTimeout(self._t);
      self._t = setTimeout(function () {
        if (task) resumeTask(task.id);
        self.setState({ phase: 'resumed' });
      }, 1600);
    };
    return {
      ready: !!this.app,
      theme: theme,
      k: all[kind] || all.captcha,
      isCaptcha: kind !== 'mfa',
      isMfa: kind === 'mfa',
      isWaiting: phase === 'waiting',
      isChecking: phase === 'checking',
      isResumed: phase === 'resumed',
      isCancelled: phase === 'cancelled',
      pausedFor: phase === 'waiting' || phase === 'checking' ? 'Paused for ' + Math.floor(secs / 60) + ':' + (secs % 60 < 10 ? '0' : '') + (secs % 60) : phase === 'resumed' ? 'Resumed' : 'Cancelled',
      hint: s.hint || '',
      hasTask: !!task,
      human: !!s.human,
      toggleHuman: function (e) { self.setState({ human: e.target.checked, hint: '' }); },
      code: code,
      onDigit: function (i) {
        return function (e) {
          var v = (e.target.value || '').replace(/\D/g, '').slice(-1);
          var next = code.slice(); next[i] = v;
          self.setState({ code: next, hint: '' });
          if (v && i < 5) { var el = document.getElementById('code-' + (i + 1)); if (el) el.focus(); }
        };
      },
      onDigitKey: function (i) {
        return function (e) {
          if (e.key === 'Backspace' && !code[i] && i > 0) { var el = document.getElementById('code-' + (i - 1)); if (el) el.focus(); }
        };
      },
      verify: resume,
      resume: resume,
      front: function () { self.setState({ hint: 'The browser window is in front, and focus is on the check.' }); },
      newChallenge: function () { self.setState({ human: false, hint: 'A new challenge was loaded.' }); },
      cancel: function () {
        if (task) stopTask(task.id);
        self.router.push('/dashboard');
      }
    };
  }
}
