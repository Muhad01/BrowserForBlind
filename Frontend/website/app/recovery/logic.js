import { DCLogic } from '@/lib/dc';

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
    return {
      theme: theme,
      isDark: theme === 'dark',
      isLight: theme !== 'dark',
      themeLabel: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      toggleTheme: function () {
        var n = theme === 'dark' ? 'light' : 'dark';
        self.setState({ theme: n });
        try { window.localStorage.setItem('cight-theme', n); } catch (e) {}
      },
      isForm: !s.sent,
      isSent: !!s.sent,
      send: function () {
        var el = document.getElementById('rc-email');
        var v = el ? el.value.trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { self.setState({ error: 'Enter the email address you signed up with.' }); if (el) el.focus(); return; }
        self.setState({ sent: true, error: '' });
      },
      error: s.error || '',
      again: function () { self.setState({ sent: false }); }
    };
  }
}
