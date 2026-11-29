import { DCLogic } from '@/lib/dc';
import { update, uid } from '@/lib/store';
import { listen, speechRecognitionSupported } from '@/lib/speech';

export default class Component extends DCLogic {
  componentDidMount() {
    if (this.props.theme) return;
    try {
      var t = window.localStorage.getItem('cight-theme');
      if (t === 'dark' || t === 'light') this.setState({ theme: t });
    } catch (e) {}
  }
  componentWillUnmount() { if (this._rec) this._rec.stop(); }
  renderVals() {
    var s = this.state || {};
    var self = this;
    var theme = s.theme || this.props.theme || this.storedTheme || 'light';
    var topic = s.topic || 'general';
    var reply = s.reply || 'email';
    var dict = !!s.dict;
    var list = [['general', 'General question'], ['a11y', 'Accessibility feedback'], ['testing', 'Take part in testing'], ['bug', 'Report a problem'], ['org', 'Organisations']];
    var label = 'a general question';
    list.forEach(function (x) { if (x[0] === topic) label = x[1].toLowerCase(); });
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
      topics: list.map(function (x) { return { label: x[1], on: topic === x[0] ? 'true' : 'false', pick: function () { self.setState({ topic: x[0] }); } }; }),
      pickTesting: function () { self.setState({ topic: 'testing', sent: false }); },
      replyEmail: reply === 'email' ? 'true' : 'false',
      replyPhone: reply === 'phone' ? 'true' : 'false',
      isPhone: reply === 'phone',
      pickEmail: function () { self.setState({ reply: 'email' }); },
      pickPhone: function () { self.setState({ reply: 'phone' }); },
      dictating: dict ? 'true' : 'false',
      isDictating: dict,
      dictateLabel: dict ? 'Listening — press to stop' : 'Dictate instead',
      toggleDictate: function () {
        if (dict) { if (self._rec) self._rec.stop(); self.setState({ dict: false }); return; }
        if (!speechRecognitionSupported()) { self.setState({ errors: ['Dictation isn’t available in this browser. Please type your message.'] }); return; }
        var before = s.msg ? s.msg.replace(/\s+$/, '') + ' ' : '';
        self.setState({ dict: true });
        self._rec = listen({
          onInterim: function (text) { self.setState({ msg: before + text }); },
          onFinal: function (text) { self._rec = null; self.setState({ msg: before + text, dict: false }); },
          onError: function () { self._rec = null; self.setState({ dict: false }); }
        });
        if (!self._rec) self.setState({ dict: false });
      },
      msg: s.msg || '',
      onMsg: function (e) { self.setState({ msg: e.target.value }); },
      errors: s.errors || [],
      hasErrors: (s.errors || []).length > 0,
      defaultName: self.app && self.app.user ? self.app.user.name : '',
      defaultEmail: self.app && self.app.user ? self.app.user.email : '',
      msgPlaceholder: dict ? 'Speak now — your words will appear here…' : 'Tell us what’s on your mind',
      msgHint: dict ? 'Dictation is on. Press the button again when you’ve finished.' : 'You can type or dictate. Up to 2,000 characters.',
      isForm: !s.sent,
      isSent: !!s.sent,
      topicLabel: label,
      replyVia: reply === 'phone' ? 'with a phone call' : 'by email',
      submit: function (e) {
        e.preventDefault();
        var f = new FormData(e.currentTarget);
        var name = String(f.get('name') || '').trim();
        var email = String(f.get('email') || '').trim();
        var message = (s.msg || '').trim();
        var phone = String(f.get('phone') || '').trim();
        var errors = [];
        if (!name) errors.push('Enter your name.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Enter a valid email address.');
        if (!message) errors.push('Write a message, or press “Dictate instead” to say it.');
        if (reply === 'phone' && phone.replace(/\D/g, '').length < 7) errors.push('Enter a phone number so we can call you.');
        self.setState({ errors: errors });
        if (errors.length) return;
        if (self._rec) self._rec.stop();
        update(function (d) { d.contact.push({ id: uid('msg'), name: name, email: email, topic: label, message: message, at: Date.now() }); });
        self.setState({ sent: true, dict: false, msg: '', errors: [], sentCount: (s.sentCount || 0) + 1 });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      reset: function () { self.setState({ sent: false }); }
    };
  }
}
