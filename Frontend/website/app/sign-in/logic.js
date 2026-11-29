import { DCLogic } from '@/lib/dc';
import { update, DEMO_ACCOUNT } from '@/lib/store';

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
    var errText = s.error || (this.props.showError ? 'That email and password don’t match.' : '');
    var err = !!errText;
    var app = this.app;
    var next = typeof this.props.next === 'string' && this.props.next.charAt(0) === '/' ? this.props.next : '/dashboard';
    var signIn = function (acc) {
      update(function (d) { d.user = { name: acc.name, email: acc.email }; });
      self.router.push(next);
    };
    return {
      errorText: errText,
      submit: function (e) {
        e.preventDefault();
        var f = new FormData(e.currentTarget);
        var email = String(f.get('email') || '').trim().toLowerCase();
        var pass = String(f.get('password') || '');
        if (!email || !pass) { self.setState({ error: 'Enter your email and password.' }); return; }
        var acc = app && app.accounts.find(function (a) { return a.email === email; });
        if (!acc || acc.password !== pass) { self.setState({ error: 'That email and password don’t match.' }); return; }
        signIn(acc);
      },
      demo: function () {
        var acc = (app && app.accounts.find(function (a) { return a.email === DEMO_ACCOUNT.email; })) || DEMO_ACCOUNT;
        if (app && !app.accounts.some(function (a) { return a.email === DEMO_ACCOUNT.email; })) update(function (d) { d.accounts.push(DEMO_ACCOUNT); });
        signIn(acc);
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
      showError: err,
      invalid: err ? 'true' : 'false',
      passType: shown ? 'text' : 'password',
      passShown: shown ? 'true' : 'false',
      passBtn: shown ? 'Hide' : 'Show',
      togglePass: function () { self.setState({ shown: !shown }); }
    };
  }
}
