import { DCLogic } from '@/lib/dc';
import { describeAnswer } from '@/lib/agent';
import { speak, stopSpeaking, listen, speechRecognitionSupported } from '@/lib/speech';
import { fmtTime } from '@/lib/store';

var SUMMARY = 'This is an exhibition page called Monsoon in the City. A wide photo of a flooded street at dusk fills the top. Below it are two more photographs, a bar chart of monthly rainfall, and a Buy tickets button. A cookie notice is covering the bottom of the page.';
var RATES = { Slower: 0.8, Normal: 1, Faster: 1.3 };

export default class Component extends DCLogic {
  componentDidMount() {
    if (this.props.theme) return;
    try {
      var t = window.localStorage.getItem('cight-theme');
      if (t === 'dark' || t === 'light') this.setState({ theme: t });
    } catch (e) {}
  }
  componentWillUnmount() { stopSpeaking(); if (this._rec) this._rec.stop(); }
  read(text) {
    var self = this;
    var speed = (this.state || {}).speed || 'Normal';
    var synth = window.speechSynthesis;
    if (!synth) { this.setState({ playing: false, noVoice: true }); return; }
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.rate = RATES[speed] || 1;
    u.onend = function () { self.setState({ playing: false }); };
    u.onerror = function () { self.setState({ playing: false }); };
    synth.speak(u);
    this.setState({ playing: true });
  }
  ask(question) {
    var q = (question || '').trim();
    if (!q) return;
    var a = describeAnswer(q);
    var list = ((this.state || {}).qa || []).concat([{ q: q, a: a, at: fmtTime(Date.now()) }]);
    this.setState({ qa: list, question: '' });
    speak(a);
  }
  renderVals() {
    var s = this.state || {};
    var self = this;
    var theme = s.theme || this.props.theme || this.storedTheme || 'light';
    var playing = !!s.playing;
    var listening = !!s.listening;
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
      isPlaying: playing,
      isPaused: !playing,
      playClass: playing ? 'is-playing' : 'is-paused',
      playLabel: playing ? 'Pause reading aloud' : 'Read the summary aloud',
      playStatus: s.noVoice ? 'Reading aloud isn’t available in this browser' : playing ? 'Reading aloud…' : 'Press play to hear the summary',
      togglePlay: function () {
        if (playing) { stopSpeaking(); self.setState({ playing: false }); }
        else self.read(SUMMARY);
      },
      speed: s.speed || 'Normal',
      onSpeed: function (e) { self.setState({ speed: e.target.value }); },
      question: s.question || '',
      onQuestion: function (e) { self.setState({ question: e.target.value }); },
      submitQuestion: function (e) { if (e) e.preventDefault(); self.ask(s.question); },
      askVoiceLabel: listening ? 'Listening… press to stop' : 'Ask by voice',
      askVoicePressed: listening ? 'true' : 'false',
      askByVoice: function () {
        if (listening) { if (self._rec) self._rec.stop(); self.setState({ listening: false }); return; }
        if (!speechRecognitionSupported()) { self.setState({ qa: (s.qa || []).concat([{ q: '(voice)', a: 'Voice input isn’t available in this browser. Type your question instead.', at: fmtTime(Date.now()) }]) }); return; }
        self.setState({ listening: true });
        self._rec = listen({
          onInterim: function (text) { self.setState({ question: text }); },
          onFinal: function (text) { self._rec = null; self.setState({ listening: false }); self.ask(text); },
          onError: function () { self._rec = null; self.setState({ listening: false }); }
        });
        if (!self._rec) self.setState({ listening: false });
      },
      suggest: function (text) { return function () { self.ask(text); }; },
      qa: (s.qa || []).map(function (x, i) {
        return { id: i, q: x.q, a: x.a, at: x.at, again: function () { speak(x.a, { force: true }); } };
      }),
      hasQa: (s.qa || []).length > 0
    };
  }
}
