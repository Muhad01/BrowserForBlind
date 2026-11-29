import { DCLogic } from '@/lib/dc';
import { findTask, fmtWhen, fmtTime, fmtDuration, update } from '@/lib/store';
import { runCommand } from '@/lib/agent';
import { speak } from '@/lib/speech';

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
    var task = app ? (findTask(app, this.props.id) || app.tasks.slice().sort(function (a, b) { return b.createdAt - a.createdAt; })[0]) : null;
    if (!task) return { ready: !!app, theme: theme, missing: true };

    var ses = app.sessions.find(function (x) { return x.id === task.sessionId; });
    var labels = { completed: 'Completed', failed: 'Failed', cancelled: 'Cancelled', running: 'In progress', awaiting: 'Needs your approval', paused: 'Paused for you' };
    var live = task.status === 'running' || task.status === 'awaiting' || task.status === 'paused';
    var actions = task.steps.filter(function (x) { return x.status !== 'pending'; });
    var errors = task.steps.filter(function (x) { return x.error; });
    var approvals = task.steps.filter(function (x) { return x.kind === 'confirm'; });

    var steps = [{
      id: 'start', time: fmtTime(task.createdAt, true), node: 'n-info', icon: 'play', title: 'Task started',
      text: (task.source === 'voice' ? 'Your spoken command' : 'Your typed command') + ' was accepted and announced.'
    }];
    task.steps.forEach(function (x) {
      if (x.status === 'pending') return;
      steps.push({
        id: x.id, time: fmtTime(x.at || task.createdAt, true),
        node: x.status === 'done' ? 'n-ok' : x.status === 'running' ? 'n-info' : x.status === 'cancelled' ? 'n-stop' : 'n-err',
        icon: x.status === 'done' ? 'check' : x.status === 'running' ? 'dots' : x.status === 'cancelled' ? 'stop' : 'cross',
        title: x.label, action: x.action, target: x.target, hasTags: true,
        policy: x.kind === 'perception' ? 'Perception' : x.kind === 'confirm' ? 'Needs approval' : x.kind === 'intervene' ? 'Handed to you' : 'Allowed',
        policyCls: x.kind === 'perception' ? 'tag tag-percep' : 'tag tag-allow',
        note: x.note || (x.status === 'running' ? labels[task.status] : ''),
        hasError: !!x.error, errTitle: x.error ? x.error.title : '', errText: x.error ? x.error.text : ''
      });
    });
    if (!live) {
      steps.push({
        id: 'end', time: fmtTime(task.finishedAt || task.createdAt, true),
        node: task.status === 'completed' ? 'n-ok' : task.status === 'cancelled' ? 'n-stop' : 'n-err',
        icon: task.status === 'completed' ? 'check' : task.status === 'cancelled' ? 'stop' : 'warn',
        title: 'Task ' + labels[task.status].toLowerCase(), text: '“' + (task.outcome || '') + '”'
      });
    }

    var next = {
      completed: { t: 'What next', x: 'Carry on in the same session, or ask Cight for something new. Anything sensitive will still ask for your approval.', a: 'Continue in this session' },
      failed: { t: 'How to recover', x: 'Try the same command again in a moment, or say “describe the page” to hear what the page shows now.', a: 'Try again' },
      cancelled: { t: 'Pick up where you left off', x: 'The page is still open in this session. Run the command again to finish it.', a: 'Return to the session' }
    }[task.status] || { t: 'This task is still running', x: 'Follow along on the assistant page, or stop it there at any time.', a: 'Open the assistant' };

    var openSession = function () {
      if (ses && ses.status !== 'closed') update(function (d) { d.currentSessionId = ses.id; });
      self.router.push('/dashboard');
    };
    var rerun = function () {
      if (ses && ses.status !== 'closed') update(function (d) { d.currentSessionId = ses.id; });
      runCommand(task.command, 'typed');
      self.router.push('/dashboard');
    };

    return {
      ready: true,
      missing: false,
      theme: theme,
      outcome: live ? 'running' : task.status,
      outcomeLabel: labels[task.status],
      meta: (ses ? ses.title : 'Deleted session') + ' · ' + fmtWhen(task.createdAt) + ' · ' + (task.finishedAt ? fmtDuration(task.finishedAt - task.createdAt) : 'running'),
      title: task.command,
      saidLabel: 'What you said · ' + (task.source === 'voice' ? 'voice' : 'typed'),
      hearAgain: function () { speak(task.command, { force: true }); },
      goal: task.goal, website: task.website, lookingFor: task.lookingFor, conditions: task.conditions,
      needsApproval: approvals.length ? 'Yes — ' + (task.approval ? task.approval.title : approvals[0].label) : 'No — nothing sensitive in this task',
      steps: steps,
      outcomeText: live ? 'This task is still running. ' + labels[task.status] + '.' : task.outcome,
      actionsCount: actions.length + (task.retries ? ', including ' + task.retries + (task.retries === 1 ? ' retry' : ' retries') : ''),
      errorsText: errors.length ? errors.length + (task.status === 'failed' ? ' · task stopped' : ', recovered automatically') : 'None',
      approvalsText: approvals.length ? approvals.length + (task.approval && task.approval.answer ? (task.approval.answer === 'yes' ? ' · you confirmed' : ' · you declined') : ' · waiting') : 'None needed',
      nextTitle: next.t, nextText: next.x, nextAction: next.a,
      nextPress: task.status === 'failed' ? rerun : openSession,
      runAgain: rerun,
      isLive: live,
      liveHref: task.status === 'awaiting' ? '/confirm?task=' + task.id : task.status === 'paused' ? '/intervention?task=' + task.id + '&kind=' + (task.intervention || 'captcha') : '/dashboard'
    };
  }
}
