import { DCLogic, signOut } from '@/lib/dc';
import { update, resetAll, DEFAULT_SETTINGS } from '@/lib/store';
import { speak } from '@/lib/speech';

export default class Component extends DCLogic {
  componentDidMount() {
    if (this.props.theme) return;
    try {
      var t = window.localStorage.getItem('cight-theme-choice') || window.localStorage.getItem('cight-theme');
      if (t === 'dark' || t === 'light' || t === 'system') this.setState({ themeChoice: t });
    } catch (e) {}
  }
  componentWillUnmount() { clearTimeout(this._t); }
  flash(msg) {
    var self = this;
    this.setState({ saved: msg || 'Saved' });
    clearTimeout(this._t);
    this._t = setTimeout(function () { self.setState({ saved: '' }); }, 2500);
  }
  save(fn, msg) {
    update(function (d) { fn(d.settings, d); });
    this.flash(msg);
  }
  renderVals() {
    var s = this.state || {};
    var self = this;
    var app = this.app;
    var settings = (app && app.settings) || DEFAULT_SETTINGS;
    var user = (app && app.user) || { name: '', email: '' };
    var choice = s.themeChoice || this.props.theme || this.storedThemeChoice || this.storedTheme || 'light';
    var theme = choice;
    if (choice === 'system') {
      theme = 'light';
      try { if (window.matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark'; } catch (e) {}
    }
    var on = settings.toggles;
    function pick(c) {
      return function () {
        try { window.localStorage.setItem('cight-theme-choice', c); window.localStorage.setItem('cight-theme', c === 'system' ? theme : c); } catch (e) {}
        self.setState({ themeChoice: c });
        self.flash('Theme set to ' + c);
      };
    }
    function toggles(list) {
      return list.map(function (x) {
        return { id: 'sw-' + x[0], label: x[1], desc: x[2], on: on[x[0]] ? 'true' : 'false', toggle: function () {
          var next = !on[x[0]];
          self.save(function (st) { st.toggles[x[0]] = next; }, x[1] + (next ? ' turned on' : ' turned off'));
        } };
      });
    }
    function seg(key, opts) {
      var cur = settings[key];
      return opts.map(function (o) {
        return { label: o[1], on: cur === o[0] ? 'true' : 'false', pick: function () { self.save(function (st) { st[key] = o[0]; }, o[1] + ' selected'); } };
      });
    }
    function select(key, label) {
      return function (e) { var v = e.target.value; self.save(function (st) { st[key] = v; }, label + ' set to ' + v); };
    }
    var rate = settings.rate || 1;
    var micTest = !!s.micTest;
    var sitesCount = 3;
    return {
      ready: !!app,
      theme: theme,
      th: { light: choice === 'light' ? 'true' : 'false', dark: choice === 'dark' ? 'true' : 'false', system: choice === 'system' ? 'true' : 'false' },
      pickLight: pick('light'), pickDark: pick('dark'), pickSystem: pick('system'),
      sizes: seg('size', [['m', 'Default'], ['l', 'Large'], ['xl', 'Extra large']]),
      listenModes: seg('listen', [['press', 'When I press again'], ['pause', 'When I pause']]),
      details: seg('detail', [['brief', 'Brief'], ['detailed', 'Detailed']]),
      appearanceToggles: toggles([['motion', 'Reduce motion', 'Stops the waveform and other animations. Also follows your device setting.']]),
      voiceToggles: toggles([['earcon', 'Play a sound when listening starts and stops', 'A short tone tells you the microphone is on or off.']]),
      speechToggles: toggles([
        ['speak', 'Speak responses aloud', 'Everything spoken is also shown as text on screen.'],
        ['announce', 'Announce each browser action', 'For example, “Opening the product page”.'],
        ['autoDescribe', 'Describe new pages automatically', 'Otherwise, ask “what’s on this page?” whenever you like.']
      ]),
      a11yToggles: toggles([
        ['sr', 'Send updates to my screen reader', 'Status, confirmations and errors are announced through live regions.'],
        ['focus', 'Extra-thick focus outline', 'Makes the keyboard focus ring wider and easier to spot.'],
        ['borders', 'Stronger borders', 'Increases contrast on the edges of controls and panels.']
      ]),
      mic: settings.mic, onMic: select('mic', 'Microphone'),
      lang: settings.lang, onLang: select('lang', 'Language'),
      voiceName: settings.voice, onVoice: select('voice', 'Voice'),
      previewVoice: function () { speak('Hello, I’m Cight. This is how I will sound when I read pages to you.', { force: true }); },
      rate: String(rate),
      rateText: rate.toFixed(1) + '× normal speed',
      setRate: function (e) { var v = parseFloat(e.target.value); self.save(function (st) { st.rate = v; }, 'Speaking speed changed'); },
      micTestText: micTest ? 'Listening… say something to see the level move.' : 'Check that Cight can hear you before you start.',
      micTestBtn: micTest ? 'Stop test' : 'Start test',
      micTestPressed: micTest ? 'true' : 'false',
      meterClass: micTest ? 'live' : '',
      toggleMicTest: function () {
        if (micTest) {
          if (self._stream) { self._stream.getTracks().forEach(function (t) { t.stop(); }); self._stream = null; }
          self.setState({ micTest: false });
          return;
        }
        self.setState({ micTest: true });
        try {
          navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) { self._stream = st; }).catch(function () {
            self.setState({ micTest: false });
            self.flash('The microphone is blocked. Allow it in your browser’s site settings.');
          });
        } catch (e) {}
      },
      userName: s.name !== undefined ? s.name : user.name,
      userEmail: s.email !== undefined ? s.email : user.email,
      onName: function (e) { self.setState({ name: e.target.value }); },
      onEmail: function (e) { self.setState({ email: e.target.value }); },
      saveName: function () {
        var v = (s.name !== undefined ? s.name : user.name).trim();
        if (!v || v === user.name) { self.setState({ name: undefined }); return; }
        update(function (d) {
          var acc = d.accounts.find(function (a) { return a.email === user.email; });
          if (acc) acc.name = v;
          d.user.name = v;
        });
        self.setState({ name: undefined });
        self.flash('Name saved');
      },
      saveEmail: function () {
        var v = (s.email !== undefined ? s.email : user.email).trim().toLowerCase();
        if (v === user.email) { self.setState({ email: undefined }); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { self.flash('That email address doesn’t look right — not saved.'); return; }
        update(function (d) {
          var acc = d.accounts.find(function (a) { return a.email === user.email; });
          if (acc) acc.email = v;
          d.user.email = v;
        });
        self.setState({ email: undefined });
        self.flash('Email saved');
      },
      sitesText: sitesCount + ' websites. Passwords are stored encrypted and entered for you; one-time codes never are.',
      profilesText: (app ? new Set(app.sessions.map(function (x) { return x.profile; })).size : 2) + ' profiles keep your sites signed in between sessions.',
      manageSignIns: function () { self.flash('Saved sign-ins: demo-store.cight.local, en.wikipedia.org, gallery.cight.local'); },
      saved: s.saved || '',
      signOut: function () { signOut(self.router); },
      deleteAccount: function () {
        if (!window.confirm('Delete your account? This removes your sessions, history and saved sign-ins from this browser. It can’t be undone.')) return;
        var email = user.email;
        resetAll(false);
        update(function (d) { d.accounts = d.accounts.filter(function (a) { return a.email !== email || a.email === 'demo@cight.app'; }); });
        self.router.push('/');
      },
      resetDemo: function () {
        if (!window.confirm('Reset the demo data? Your sessions, tasks and settings go back to the starting example.')) return;
        resetAll(true);
        self.flash('Demo data reset');
      }
    };
  }
}
