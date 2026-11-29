import { DCLogic } from '@/lib/dc';
import { update, uid, fmtAgo, fmtWhen } from '@/lib/store';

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
    var app = this.app;
    var labels = { active: 'Active', inactive: 'Inactive', error: 'Error' };
    var all = app ? app.sessions.slice().sort(function (a, b) { return b.lastAt - a.lastAt; }) : [];
    var taskCount = function (id) { return app.tasks.filter(function (t) { return t.sessionId === id; }).length; };
    var announce = function (text) { self.setState({ announce: text }); };

    var open = all.filter(function (x) { return x.status !== 'closed'; }).map(function (x) {
      var st = x.status;
      return {
        id: x.id, title: x.title, url: x.url, last: fmtAgo(x.lastAt), profile: x.profile,
        status: labels[st] + (app.currentSessionId === x.id ? ' · current' : ''), chip: 'chip-' + st,
        isError: st === 'error', canContinue: st !== 'error', anim: s.fresh === x.id ? 'row-in' : '',
        tasksText: taskCount(x.id) + (taskCount(x.id) === 1 ? ' task' : ' tasks'),
        cont: function () {
          update(function (d) {
            d.currentSessionId = x.id;
            d.sessions.forEach(function (y) {
              if (y.id === x.id) { y.status = 'active'; y.lastAt = Date.now(); }
              else if (y.status === 'active') y.status = 'inactive';
            });
          });
          self.router.push('/dashboard');
        },
        close: function () {
          update(function (d) {
            var y = d.sessions.find(function (z) { return z.id === x.id; });
            y.status = 'closed';
            y.lastAt = Date.now();
            d.tasks.forEach(function (t) {
              if (t.sessionId === x.id && (t.status === 'running' || t.status === 'awaiting' || t.status === 'paused')) {
                t.status = 'cancelled'; t.finishedAt = Date.now(); t.note = 'Session closed';
              }
            });
            if (d.currentSessionId === x.id) d.currentSessionId = null;
          });
          announce('Session closed: ' + x.title + '. Its browser was released.');
        },
        repair: function () {
          update(function (d) { d.sessions.find(function (z) { return z.id === x.id; }).status = 'inactive'; });
          announce('Profile repaired. ' + x.title + ' is ready again.');
        },
        rename: function () {
          var name = window.prompt('Rename session', x.title);
          if (!name || !name.trim()) return;
          update(function (d) { d.sessions.find(function (z) { return z.id === x.id; }).title = name.trim(); });
          announce('Session renamed to ' + name.trim() + '.');
        }
      };
    });

    var closed = all.filter(function (x) { return x.status === 'closed'; }).map(function (x) {
      return {
        id: x.id, title: x.title, url: x.url, tasks: String(taskCount(x.id)), last: fmtWhen(x.lastAt), anim: '',
        href: '/history?session=' + x.id,
        reopen: function () {
          update(function (d) {
            d.sessions.forEach(function (y) { if (y.status === 'active') y.status = 'inactive'; });
            var y = d.sessions.find(function (z) { return z.id === x.id; });
            y.status = 'active'; y.lastAt = Date.now();
            d.currentSessionId = x.id;
          });
          announce('Session reopened: ' + x.title + '.');
        },
        remove: function () {
          if (!window.confirm('Delete “' + x.title + '” and its task history? This can’t be undone.')) return;
          update(function (d) {
            d.sessions = d.sessions.filter(function (z) { return z.id !== x.id; });
            d.tasks = d.tasks.filter(function (t) { return t.sessionId !== x.id; });
          });
          announce('Session deleted: ' + x.title + '.');
        }
      };
    });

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
      openSessions: open,
      noOpen: open.length === 0,
      openCount: open.length + (open.length === 1 ? ' session' : ' sessions'),
      closedSessions: closed,
      noClosed: closed.length === 0,
      announce: s.announce || '',
      startNew: function () {
        var id = uid('ses');
        var n = app.sessions.filter(function (x) { return /^New session/.test(x.title); }).length + 1;
        update(function (d) {
          d.sessions.forEach(function (y) { if (y.status === 'active') y.status = 'inactive'; });
          d.sessions.unshift({ id: id, title: 'New session ' + n, url: 'about:blank', profile: 'Personal', status: 'active', createdAt: Date.now(), lastAt: Date.now() });
          d.currentSessionId = id;
        });
        self.setState({ fresh: id, announce: 'New session started. Say what you would like to do.' });
      }
    };
  }
}
