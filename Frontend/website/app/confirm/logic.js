import { DCLogic } from '@/lib/dc';
import { findTask } from '@/lib/store';
import { answerApproval } from '@/lib/agent';

var EXPIRY_S = 300;

var DEMO = {
  submitForm: {
    title: 'Send your delivery details to the demo store?',
    what: 'I am about to press “Continue to payment” on the checkout form. This shares the details below with the website.',
    facts: [{ k: 'Website', v: 'demo-store.cight.local/checkout' }, { k: 'Name', v: 'Hamza Rauf' }, { k: 'Address', v: 'Your saved “Home” address' }, { k: 'Phone', v: 'Ending in 21' }],
    why: 'this sends personal information to a website. I never do that without your clear yes.',
    yes: 'Confirm and send', no: 'Cancel, don’t send',
    doneYes: 'Your details were sent. I’m on the payment page now and will stop again before any payment.', doneNo: 'Nothing was sent. The checkout form is still open and the task is paused.'
  },
  purchase: {
    title: 'Place this order for $34.00?',
    what: 'I am about to press “Place order” for the Trailhead Daypack using the demo store’s test payment.',
    facts: [{ k: 'Website', v: 'demo-store.cight.local/checkout' }, { k: 'Item', v: 'Trailhead Daypack, black · 1' }, { k: 'Total', v: '$34.00 including delivery' }, { k: 'Payment', v: 'Demo store test card' }],
    why: 'placing an order commits you to a purchase and can’t be undone from here.',
    yes: 'Confirm and place order', no: 'Cancel, don’t order',
    doneYes: 'The order was placed. I’ll read you the confirmation number next.', doneNo: 'No order was placed. Your cart still has the backpack.'
  },
  sendMessage: {
    title: 'Send this message to the seller?',
    what: 'I am about to press “Send” on the contact form with the message you dictated.',
    facts: [{ k: 'Website', v: 'demo-store.cight.local/contact' }, { k: 'To', v: 'Customer support' }, { k: 'Message', v: '“Does the Trailhead Daypack have a laptop sleeve?”' }],
    why: 'a sent message can’t be taken back, and it goes out in your name.',
    yes: 'Confirm and send', no: 'Cancel, don’t send',
    doneYes: 'Your message was sent. I’ll let you know if a reply appears on the page.', doneNo: 'The message was not sent. It is still in the form if you want to change it.'
  },
  deleteData: {
    title: 'Delete 3 items from your wishlist?',
    what: 'I am about to press “Remove selected” on your wishlist page.',
    facts: [{ k: 'Website', v: 'demo-store.cight.local/wishlist' }, { k: 'Items', v: 'Rain jacket, Travel mug, Desk lamp' }, { k: 'Can it be undone?', v: 'No — the store deletes them permanently' }],
    why: 'deleting is permanent. I always check with you before removing anything.',
    yes: 'Confirm and delete', no: 'Cancel, keep them',
    doneYes: 'The 3 items were removed from your wishlist.', doneNo: 'Nothing was deleted. Your wishlist is unchanged.'
  }
};

export default class Component extends DCLogic {
  componentDidMount() {
    var self = this;
    if (!this.props.theme) {
      try {
        var t = window.localStorage.getItem('cight-theme');
        if (t === 'dark' || t === 'light') this.setState({ theme: t });
      } catch (e) {}
    }
    this._tick = setInterval(function () {
      self.setState({ now: Date.now() });
      var task = self.task();
      if (task && task.status === 'awaiting' && self.remaining(task) <= 0) answerApproval(task.id, false);
    }, 1000);
    this._onKey = function (e) {
      if (e.key === 'Escape') { var t = self.task(); if (t && t.status === 'awaiting') answerApproval(t.id, false); }
    };
    window.addEventListener('keydown', this._onKey);
  }
  componentWillUnmount() {
    clearInterval(this._tick);
    window.removeEventListener('keydown', this._onKey);
  }
  task() {
    var app = this.app;
    if (!app) return null;
    if (this.props.task) return findTask(app, this.props.task);
    if (this.props.action) return null;
    return app.tasks.filter(function (t) { return t.status === 'awaiting'; }).sort(function (a, b) { return b.createdAt - a.createdAt; })[0] || null;
  }
  remaining(task) {
    var step = task.steps.find(function (x) { return x.status === 'running'; });
    var since = step && step.at ? step.at : task.createdAt;
    return Math.max(0, Math.round(EXPIRY_S - (Date.now() - since) / 1000));
  }
  renderVals() {
    var s = this.state || {};
    var self = this;
    var theme = s.theme || this.props.theme || this.storedTheme || 'light';
    var app = this.app;
    var task = this.task();
    var ses = task && app ? app.sessions.find(function (x) { return x.id === task.sessionId; }) : null;
    var c, result, linked = !!(task && task.approval);

    if (linked) {
      c = task.approval;
      result = task.approval.answer || (task.status === 'awaiting' ? null : 'no');
    } else if (this.props.action) {
      c = DEMO[this.props.action] || DEMO.submitForm;
      result = s.result || null;
    } else {
      c = null;
      result = null;
    }
    var rem = linked && task.status === 'awaiting' ? this.remaining(task) : EXPIRY_S;
    var mm = Math.floor(rem / 60), ss = rem % 60;

    return {
      ready: !!app,
      theme: theme,
      hasRequest: !!c,
      noRequest: !c,
      c: c || { facts: [] },
      sessionTitle: ses ? ses.title : 'Shopping on the demo store',
      isOpen: !!c && !result,
      isDone: !!c && !!result,
      wasConfirmed: result === 'yes',
      wasCancelled: result === 'no',
      doneTitle: result === 'yes' ? 'Confirmed' : 'Cancelled',
      doneText: c ? (result === 'yes' ? c.doneYes : c.doneNo) : '',
      doneBg: result === 'yes' ? 'var(--ok-bg)' : 'var(--bg2)',
      doneFg: result === 'yes' ? 'var(--ok)' : 'var(--muted)',
      expiry: 'This request expires in ' + mm + ':' + (ss < 10 ? '0' : '') + ss + '. If it expires, nothing is sent.',
      confirm: function () { if (linked) answerApproval(task.id, true); else self.setState({ result: 'yes' }); },
      cancel: function () { if (linked) answerApproval(task.id, false); else self.setState({ result: 'no' }); },
      canReset: !linked,
      reset: function () { self.setState({ result: null }); },
      detailsHref: linked ? '/task-detail?id=' + task.id : '/history'
    };
  }
}
