import { DCLogic } from '@/lib/dc';
import { update } from '@/lib/store';

export default class Component extends DCLogic {
  componentDidMount() {
    if (this.props.theme) return;
    try {
      var t = window.localStorage.getItem('cight-theme');
      if (t === 'dark' || t === 'light') this.setState({ theme: t });
    } catch (e) {}
  }
  renderVals() {
    var s = this.state || {};
    var self = this;
    var theme = s.theme || this.props.theme || this.storedTheme || 'light';
    var shown = !!s.shown;
    var app = this.app;
    var pw = s.pw || '';
    var okLen = pw.length >= 8, okNum = /\d/.test(pw);
    return {
      errors: s.errors || [],
      hasErrors: (s.errors || []).length > 0,
      onPw: function (e) { self.setState({ pw: e.target.value }); },
      ruleLen: okLen ? 'var(--ok)' : 'var(--muted)',
      ruleNum: okNum ? 'var(--ok)' : 'var(--muted)',
      okLen: okLen, okNum: okNum,
      submit: function (e) {
        e.preventDefault();
        var f = new FormData(e.currentTarget);
        var name = String(f.get('name') || '').trim();
        var email = String(f.get('email') || '').trim().toLowerCase();
        var pass = String(f.get('password') || '');
        var errors = [];
        if (!name) errors.push('Enter your full name.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Enter a valid email address.');
        else if (app && app.accounts.some(function (a) { return a.email === email; })) errors.push('An account with that email already exists. Sign in instead.');
        if (pass.length < 8 || !/\d/.test(pass)) errors.push('Your password needs at least 8 characters and one number.');
        if (!f.get('agree')) errors.push('Agree to the terms of use and privacy notice to continue.');
        self.setState({ errors: errors });
        if (errors.length) return;
        var speakOn = !!f.get('speak'), describeOn = !!f.get('describe');
        update(function (d) {
          d.accounts.push({ name: name, email: email, password: pass });
          d.user = { name: name, email: email };
          d.settings.toggles.speak = speakOn;
          d.settings.toggles.autoDescribe = describeOn;
          d.currentSessionId = null;
        });
        self.router.push('/dashboard?new=1');
      },
      theme: theme,
      isDark: theme === 'dark',
      isLight: theme !== 'dark',
      themeLabel: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      toggleTheme: function () {
        var n = theme === 'dark' ? 'light' : 'dark';
        self.setState({ theme: n });
        try { window.localStorage.setItem('cight-theme', n); } catch (e) {}
      },
      passType: shown ? 'text' : 'password',
      passShown: shown ? 'true' : 'false',
      passBtn: shown ? 'Hide' : 'Show',
      togglePass: function () { self.setState({ shown: !shown }); }
    };
  }
}
