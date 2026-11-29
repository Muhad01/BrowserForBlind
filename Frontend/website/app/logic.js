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
    var mode = s.mode || 'task';
    var bill = s.bill || 'monthly';
    var open = s.open === undefined ? 0 : s.open;
    var faqData = [
      ['Does CIGHT-BROWSER replace my screen reader?', 'No — it works alongside it. Every spoken update is also written on screen and announced through your screen reader, and everything works from the keyboard.'],
      ['What do I need to use it?', 'A computer with Chrome, Edge or another Chromium-based browser, a microphone, and speakers or headphones. Nothing else to install or buy.'],
      ['Will it solve CAPTCHAs or security codes for me?', 'No. Those checks exist to confirm a person is there, so Cight pauses, tells you what’s needed, and carries on once you’ve done it.'],
      ['How are my passwords handled?', 'They’re stored securely and filled in for you when you sign in to a site. They’re never read aloud, and one-time codes are never stored.'],
      ['Can it buy things or delete things without asking?', 'Never. Purchases, deletions, account changes and sharing personal details always wait for your clear “confirm”.'],
      ['Does it work on every website?', 'It works with most everyday sites — shops, articles, forms and galleries. If a page can’t be handled, Cight stops and tells you why instead of guessing.'],
      ['How do I stop a task?', 'Say “stop” or press Stop at any time. Cight also stops by itself if a page keeps repeating without making progress.'],
      ['What happens if my connection drops?', 'Your tasks are saved on our side, so when you reconnect, Cight picks up from what actually happened.']
    ];
    return {
      theme: theme,
      signedIn: !!(this.app && this.app.user),
      isDark: theme === 'dark',
      isLight: theme !== 'dark',
      themeLabel: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      toggleTheme: function () {
        var n = theme === 'dark' ? 'light' : 'dark';
        self.setState({ theme: n });
        try { window.localStorage.setItem('cight-theme', n); } catch (e) {}
      },
      isTask: mode === 'task',
      isPerc: mode === 'perc',
      taskSel: mode === 'task' ? 'true' : 'false',
      percSel: mode === 'perc' ? 'true' : 'false',
      modeTabId: mode === 'task' ? 'tab-task' : 'tab-perc',
      pickTask: function () { self.setState({ mode: 'task' }); },
      pickPerc: function () { self.setState({ mode: 'perc' }); },
      monthlyOn: bill === 'monthly' ? 'true' : 'false',
      yearlyOn: bill === 'yearly' ? 'true' : 'false',
      pickMonthly: function () { self.setState({ bill: 'monthly' }); },
      pickYearly: function () { self.setState({ bill: 'yearly' }); },
      personalPrice: bill === 'yearly' ? '[YEARLY PRICE]' : '[MONTHLY PRICE]',
      per: bill === 'yearly' ? '/ year' : '/ month',
      faqs: faqData.map(function (f, i) {
        var isOpen = open === i;
        return {
          q: f[0], a: f[1], cls: isOpen ? 'is-open' : '', expanded: isOpen ? 'true' : 'false',
          pid: 'faq-p-' + i, bid: 'faq-b-' + i,
          toggle: function () { self.setState({ open: isOpen ? -1 : i }); }
        };
      })
    };
  }
}
