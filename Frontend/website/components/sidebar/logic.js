import { DCLogic } from '@/lib/dc';
import { initials, currentSession, update, uid } from '@/lib/store';

export default class Component extends DCLogic {
  renderVals() {
    var active = this.props.active || 'assistant';
    var keys = ['assistant', 'sessions', 'history', 'describe', 'settings'];
    var cls = {}, cur = {};
    keys.forEach(function (k) {
      cls[k] = k === active ? 'is-active' : '';
      cur[k] = k === active ? 'page' : undefined;
    });
    var app = this.app;
    var user = (app && app.user) || { name: 'Guest', email: '' };
    var busy = app ? app.tasks.find(function (t) { return t.status === 'running' || t.status === 'awaiting' || t.status === 'paused'; }) : null;
    var statusText = 'Live updates are on. Say “stop” anytime to cancel a task.';
    if (busy) {
      statusText = busy.status === 'awaiting' ? 'Waiting for your approval: “' + busy.command + '”'
        : busy.status === 'paused' ? 'Paused for you: “' + busy.command + '”'
          : 'Working on: “' + busy.command + '”';
    }
    return {
      newTask: function (e) {
        if (!app) return;
        var cur = currentSession(app);
        var curEmpty = cur && !app.tasks.some(function (t) { return t.sessionId === cur.id; });
        // Start a blank session unless the current one is already empty
        if (!curEmpty) {
          var id = uid('ses');
          var n = app.sessions.filter(function (x) { return /^New session/.test(x.title); }).length + 1;
          update(function (d) {
            d.sessions.forEach(function (y) { if (y.status === 'active') y.status = 'inactive'; });
            d.sessions.unshift({ id: id, title: 'New session ' + n, url: 'about:blank', profile: 'Personal', status: 'active', createdAt: Date.now(), lastAt: Date.now() });
            d.currentSessionId = id;
          });
        }
        // Already on the dashboard: no navigation happens, so focus the command box here
        if (window.location.pathname === '/dashboard') {
          e.preventDefault();
          setTimeout(function () { var el = document.getElementById('cmd'); if (el) el.focus(); }, 50);
        }
      },
      theme: this.props.theme || 'light',
      cls: cls,
      cur: cur,
      userName: user.name,
      userInitials: initials(user.name),
      statusText: statusText,
      statusHref: busy ? (busy.status === 'awaiting' ? '/confirm?task=' + busy.id : busy.status === 'paused' ? '/intervention?task=' + busy.id + '&kind=' + (busy.intervention || 'captcha') : '/dashboard') : '/dashboard'
    };
  }
}
