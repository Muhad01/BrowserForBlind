import { DCLogic } from '@/lib/dc';
import { update, fmtWhen, fmtDuration } from '@/lib/store';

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
    var filter = s.filter || this.props.filter || 'all';
    var query = (s.query || '').trim().toLowerCase();
    var app = this.app;
    var sessionId = s.session === undefined ? this.props.session : s.session;
    var session = app && sessionId ? app.sessions.find(function (x) { return x.id === sessionId; }) : null;
    var labels = { completed: 'Completed', failed: 'Failed', cancelled: 'Cancelled', running: 'In progress', awaiting: 'Needs approval', paused: 'Paused' };
    var bucket = function (st) { return st === 'awaiting' || st === 'paused' || st === 'running' ? 'running' : st; };

    var data = app ? app.tasks.slice().sort(function (a, b) { return b.createdAt - a.createdAt; }).filter(function (t) {
      if (session && t.sessionId !== session.id) return false;
      return !query || t.command.toLowerCase().indexOf(query) >= 0 || (t.note || '').toLowerCase().indexOf(query) >= 0;
    }) : [];
    var counts = { all: data.length, completed: 0, failed: 0, cancelled: 0, running: 0 };
    data.forEach(function (d) { counts[bucket(d.status)]++; });
    var rows = data.filter(function (d) { return filter === 'all' || bucket(d.status) === filter; }).map(function (d) {
      var ses = app.sessions.find(function (x) { return x.id === d.sessionId; });
      var st = bucket(d.status);
      return {
        id: d.id,
        title: d.command, status: st === 'running' ? 'running' : st, statusLabel: labels[d.status],
        note: d.note || (st === 'running' ? 'Still working — open the assistant to follow along' : ''),
        noteColor: d.status === 'failed' ? 'var(--err)' : 'var(--muted)',
        session: ses ? ses.title : 'Deleted session',
        steps: String(d.steps.length),
        when: fmtWhen(d.createdAt),
        duration: d.finishedAt ? fmtDuration(d.finishedAt - d.createdAt) : 'Running',
        isCompleted: d.status === 'completed', isFailed: d.status === 'failed', isCancelled: d.status === 'cancelled', isRunning: st === 'running',
        isVoice: d.source === 'voice', isTyped: d.source !== 'voice', sourceLabel: d.source === 'voice' ? 'Spoken command' : 'Typed command',
        href: '/task-detail?id=' + d.id,
        remove: function () {
          update(function (x) { x.tasks = x.tasks.filter(function (t) { return t.id !== d.id; }); });
          self.setState({ announce: 'Task removed from history.' });
        }
      };
    });
    var names = [['all', 'All'], ['completed', 'Completed'], ['failed', 'Failed'], ['cancelled', 'Cancelled']];
    if (counts.running) names.push(['running', 'In progress']);
    return {
      ready: !!app,
      theme: theme,
      isDark: theme === 'dark',
      isLight: theme !== 'dark',
      themeLabel: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      toggleTheme: function () {
        var n = theme === 'dark' ? 'light' : 'dark';
        self.setState({ theme: n });
        try { window.localStorage.setItem('cight-theme', n); } catch (e) {}
      },
      filters: names.map(function (n) {
        return { label: n[1], count: String(counts[n[0]]), pressed: filter === n[0] ? 'true' : 'false', pick: function () { self.setState({ filter: n[0] }); } };
      }),
      query: s.query || '',
      onQuery: function (e) { self.setState({ query: e.target.value }); },
      hasSession: !!session,
      sessionTitle: session ? session.title : '',
      clearSession: function () { self.setState({ session: null }); },
      rows: rows,
      noRows: rows.length === 0,
      emptyText: query ? 'No tasks match “' + (s.query || '').trim() + '”.' : 'No tasks here yet. Ask Cight to do something on the assistant page.',
      resultText: s.announce || ('Showing ' + rows.length + ' ' + (filter === 'all' ? '' : (labels[filter] || '').toLowerCase() + ' ') + 'tasks'),
      clearAll: function () {
        if (!window.confirm('Clear all finished tasks from your history? This can’t be undone.')) return;
        update(function (x) { x.tasks = x.tasks.filter(function (t) { return t.status === 'running' || t.status === 'awaiting' || t.status === 'paused'; }); });
        self.setState({ announce: 'History cleared.' });
      }
    };
  }
}
