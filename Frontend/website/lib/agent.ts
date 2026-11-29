'use client';

import {
  type AppState, type Approval, type Step, type Task, type Message,
  currentSession, findTask, getState, uid, update,
} from './store';
import { speak } from './speech';

/*
 * Simulated assistant. It turns a command into a plan of browser steps and
 * "runs" them on timers, pausing for approvals and human-only checks exactly
 * like the real agent will. No network requests are made.
 */

type StepTpl = Omit<Step, 'id' | 'status'>;
type Plan = {
  goal: string; website: string; lookingFor: string; conditions: string; url: string;
  sessionTitle: string; intro: string; final: string; page: Task['page']; steps: StepTpl[];
};

const NUMBERS: Record<string, number> = {
  ten: 10, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100,
};
const cap = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());
const step = (action: string, target: string, label: string, extra: Partial<StepTpl> = {}): StepTpl => ({ action, target, label, kind: 'action', ...extra });

function priceLimit(t: string) {
  const m = t.match(/(?:under|below|less than|cheaper than|max(?:imum)?)\s*\$?\s*(\d+|ten|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)/);
  if (!m) return null;
  return /^\d+$/.test(m[1]) ? parseInt(m[1], 10) : NUMBERS[m[1]];
}

function extractQuery(t: string, fallback: string) {
  const m = t.match(/(?:find|search for|search|look for|looking for|buy|get|order|shop for)\s+(?:me\s+)?(?:a |an |some |the )?(.+?)(?=\s+(?:under|below|less than|on|from|and|for|with|in|at)\b|[.?!,]|$)/);
  return (m ? m[1] : fallback).trim() || fallback;
}

function extractTopic(t: string, fallback: string) {
  const m = t.match(/(?:about|summary of|article on|article about|read me|learn about|history of|wikipedia(?: page)? (?:on|for|about)?)\s+(?:the\s+)?(.+?)(?=[.?!,]|$)/);
  return cap((m ? m[1] : fallback).replace(/^(the summary of|a summary of)\s+/, '').trim());
}

function approvalFor(kind: Approval['kind'], s: AppState, ctx: Record<string, string> = {}): Approval {
  const name = s.user?.name || 'You';
  const all: Record<Approval['kind'], Approval> = {
    submitForm: {
      kind: 'submitForm', title: ctx.title || 'Send your delivery details to the demo store?',
      what: ctx.what || 'I am about to press “Continue to payment” on the checkout form. This shares the details below with the website.',
      facts: [{ k: 'Website', v: ctx.url || 'demo-store.cight.local/checkout' }, { k: 'Name', v: name }, { k: 'Address', v: 'Your saved “Home” address' }, { k: 'Phone', v: 'Ending in 21' }],
      why: 'this sends personal information to a website. I never do that without your clear yes.',
      yes: 'Confirm and send', no: 'Cancel, don’t send',
      doneYes: 'Your details were sent.', doneNo: 'Nothing was sent. The form is still open and the task is stopped.',
    },
    purchase: {
      kind: 'purchase', title: `Place this order for $${ctx.price || '34'}.00?`,
      what: `I am about to press “Place order” for the ${ctx.item || 'Trailhead Daypack'} using the demo store’s test payment.`,
      facts: [{ k: 'Website', v: 'demo-store.cight.local/checkout' }, { k: 'Item', v: (ctx.item || 'Trailhead Daypack') + ' · 1' }, { k: 'Total', v: `$${ctx.price || '34'}.00 including delivery` }, { k: 'Payment', v: 'Demo store test card' }],
      why: 'placing an order commits you to a purchase and can’t be undone from here.',
      yes: 'Confirm and place order', no: 'Cancel, don’t order',
      doneYes: 'The order was placed.', doneNo: 'No order was placed. The item is still in your cart.',
    },
    sendMessage: {
      kind: 'sendMessage', title: 'Send this message?',
      what: 'I am about to press “Send” on the contact form with the message you dictated.',
      facts: [{ k: 'Website', v: 'demo-store.cight.local/contact' }, { k: 'To', v: 'Customer support' }, { k: 'Message', v: '“' + (ctx.message || 'Hello, I have a question about my order.') + '”' }],
      why: 'a sent message can’t be taken back, and it goes out in your name.',
      yes: 'Confirm and send', no: 'Cancel, don’t send',
      doneYes: 'Your message was sent.', doneNo: 'The message was not sent. It is still in the form.',
    },
    deleteData: {
      kind: 'deleteData', title: 'Delete 3 items from your wishlist?',
      what: 'I am about to press “Remove selected” on your wishlist page.',
      facts: [{ k: 'Website', v: 'demo-store.cight.local/wishlist' }, { k: 'Items', v: 'Rain jacket, Travel mug, Desk lamp' }, { k: 'Can it be undone?', v: 'No — the store deletes them permanently' }],
      why: 'deleting is permanent. I always check with you before removing anything.',
      yes: 'Confirm and delete', no: 'Cancel, keep them',
      doneYes: 'The 3 items were removed from your wishlist.', doneNo: 'Nothing was deleted. Your wishlist is unchanged.',
    },
  };
  return all[kind];
}

// ---------- planner ----------
function plan(command: string): Plan {
  const t = command.toLowerCase().trim();
  const store = 'demo-store.cight.local';

  if (/what('?s| is) on (this|the) page|describe (this|the) page|describe the page|what can you see/.test(t)) {
    return {
      goal: 'Describe the current page', website: 'Current page', lookingFor: 'Images, charts, banners and key buttons', conditions: 'Say when something is unclear',
      url: 'gallery.cight.local/exhibitions/monsoon', sessionTitle: 'Describing a page', page: { kind: 'article', title: 'Monsoon in the City' },
      intro: 'Okay. I’ll look at the page and tell you what matters on it.',
      final: 'This is an exhibition page called Monsoon in the City. There are three photos, a rainfall chart where July is highest, and a Buy tickets button. One small image near the footer is too hard to read, so I won’t guess.',
      steps: [
        step('describe', 'whole page', 'Look at the page', { kind: 'perception', note: '7 items found' }),
        step('describe', 'images and chart', 'Describe images and the chart', { kind: 'perception', note: '1 item marked as uncertain' }),
      ],
    };
  }

  if (/\b(sign in|log in|login|signin)\b/.test(t)) {
    return {
      goal: 'Sign in to the demo store', website: 'Controlled Demo Store', lookingFor: 'Login form', conditions: 'Use your saved sign-in',
      url: store + '/login', sessionTitle: 'Signing in to the demo store', page: { kind: 'form', title: 'Sign in' },
      intro: 'I’ll sign you in with your saved password. I never read passwords aloud.',
      final: 'You’re signed in to the demo store.',
      steps: [
        step('navigate', store + '/login', 'Open the sign-in page', { meta: { url: store + '/login' } }),
        step('type', 'email ← saved email', 'Fill in your email'),
        step('type', 'password ← ••••••••', 'Fill in your saved password', { note: 'Not read aloud' }),
        step('wait', 'one-time code', 'Wait for your security code', { kind: 'intervene', meta: { intervention: 'mfa' } }),
        step('click', 'button “Continue”', 'Finish signing in', { note: 'Signed in' }),
      ],
    };
  }

  if (/\b(delete|remove|clear)\b/.test(t)) {
    return {
      goal: 'Remove items from your wishlist', website: 'Controlled Demo Store', lookingFor: 'Wishlist items', conditions: 'Ask before deleting',
      url: store + '/wishlist', sessionTitle: 'Tidying the wishlist', page: { kind: 'form', title: 'Wishlist' },
      intro: 'I’ll open your wishlist and select the items. Deleting is permanent, so I’ll ask you first.',
      final: 'The 3 items were removed from your wishlist.',
      steps: [
        step('navigate', store + '/wishlist', 'Open your wishlist', { meta: { url: store + '/wishlist' } }),
        step('select', '3 items', 'Select the items', { note: 'Rain jacket, Travel mug, Desk lamp' }),
        step('click', 'button “Remove selected”', 'Remove the selected items', { kind: 'confirm', meta: { approval: 'deleteData' } }),
      ],
    };
  }

  if (/\b(address|delivery details|fill in|submit|form)\b/.test(t)) {
    return {
      goal: 'Update your delivery details', website: 'Controlled Demo Store', lookingFor: 'Address form', conditions: 'Ask before sending personal details',
      url: store + '/account/address', sessionTitle: 'Updating delivery details', page: { kind: 'form', title: 'Delivery address' },
      intro: 'I’ll fill in the address form with your saved details, then check with you before saving.',
      final: 'Your delivery address was saved.',
      steps: [
        step('navigate', store + '/account/address', 'Open the address form', { meta: { url: store + '/account/address' } }),
        step('type', 'address fields ← saved “Home”', 'Fill in your saved address'),
        step('click', 'button “Save address”', 'Save the address', { kind: 'confirm', meta: { approval: 'submitForm' } }),
      ],
    };
  }

  if (/\b(message|email|contact|write to|send)\b/.test(t)) {
    const msg = command.match(/(?:saying|that says|message)\s+["“]?(.+?)["”]?$/i)?.[1] || 'Does the Trailhead Daypack have a laptop sleeve?';
    return {
      goal: 'Send a message to the seller', website: 'Controlled Demo Store', lookingFor: 'Contact form', conditions: 'Ask before sending',
      url: store + '/contact', sessionTitle: 'Contacting the seller', page: { kind: 'form', title: 'Contact us' },
      intro: 'I’ll write your message in the contact form and ask you before sending it.',
      final: 'Your message was sent. I’ll tell you if a reply appears.',
      steps: [
        step('navigate', store + '/contact', 'Open the contact form', { meta: { url: store + '/contact' } }),
        step('type', 'message ← “' + msg + '”', 'Write your message'),
        step('click', 'button “Send”', 'Send the message', { kind: 'confirm', meta: { approval: 'sendMessage', say: msg } }),
      ],
    };
  }

  if (/\b(train|flight|bus|timetable)\b/.test(t)) {
    return {
      goal: cap(command), website: 'Train times', lookingFor: 'Timetable', conditions: '—',
      url: 'pakrail.example/timetable', sessionTitle: 'Checking train times', page: { kind: 'blank' },
      intro: 'I’ll open the train timetable website and look that up.',
      final: 'The train times website could not be reached, so I stopped. Try again in a few minutes.',
      steps: [
        step('navigate', 'pakrail.example/timetable', 'Open the timetable', { meta: { fail: { title: 'Website unreachable', text: 'The site did not respond after 30 seconds. Nothing was clicked or typed.' } } }),
      ],
    };
  }

  if (/\b(wikipedia|article|summary|read me|learn about|history of|tell me about)\b/.test(t)) {
    const topic = extractTopic(t, 'Indus Valley Civilisation');
    const slug = topic.replace(/\s+/g, '_');
    return {
      goal: 'Read an article aloud', website: 'Wikipedia', lookingFor: 'Article: ' + topic, conditions: 'Read the summary',
      url: 'en.wikipedia.org/wiki/' + slug, sessionTitle: 'Reading about ' + topic, page: { kind: 'article', title: topic },
      intro: `Okay. I’ll open Wikipedia, find the article on ${topic}, and read you the summary.`,
      final: `Done. That was the summary of ${topic}. Say “more” to keep reading, or ask me about the images.`,
      steps: [
        step('navigate', 'en.wikipedia.org', 'Open Wikipedia', { meta: { url: 'en.wikipedia.org' } }),
        step('type', 'search ← “' + topic + '”', 'Search for “' + topic + '”'),
        step('click', 'article “' + topic + '”', 'Open the article', { meta: { url: 'en.wikipedia.org/wiki/' + slug } }),
        step('describe', 'article summary', 'Read the summary aloud', { kind: 'perception', meta: { say: `The article on ${topic} opens with a short introduction, a picture with a caption, and a contents list. I’m reading the introduction now.` } }),
      ],
    };
  }

  if (/\b(find|buy|shop|order|cart|search|look for|cheapest|price)\b/.test(t)) {
    const query = extractQuery(t, 'black backpack');
    const limit = priceLimit(t);
    const noun = cap(query.split(' ').slice(-1)[0]);
    const brands = ['Trailhead', 'City', 'Metro', 'Ridge', 'Campus', 'Transit'];
    const top = limit || 60;
    const items = brands.map((b, i) => ({ name: b + ' ' + noun, price: Math.round(top * 0.6 + i * ((top * 0.38) / 5)) }));
    const cheapest = items[0];
    const wantsCart = /\bcart\b/.test(t);
    const wantsBuy = /\b(buy|order|checkout|purchase)\b/.test(t) && !wantsCart;
    const steps: StepTpl[] = [
      step('navigate', store, 'Open the demo store', { meta: { url: store } }),
      step('type', 'search box ← “' + query + '”', 'Search “' + query + '”', { note: '24 results', meta: { url: store + '/search?q=' + encodeURIComponent(query) } }),
    ];
    if (limit) {
      steps.push(step('click', 'filter “Under $' + limit + '”', 'Keep only items under $' + limit, {
        note: '6 left',
        meta: { flaky: { title: 'Action failed · target not found', text: 'The filter had moved inside a “Price” menu. I looked at the page again and tried another way. Failed attempts in a row: 1 of 3.', recovered: 'Recovered: filtered prices through the Price menu', action: 'select', target: 'Price ▸ “Under $' + limit + '”' } },
      }));
    }
    steps.push(step('describe', 'results list', 'Read the results and pick the cheapest', {
      kind: 'perception', note: cheapest.name + ', $' + cheapest.price,
      meta: { say: `I found ${items.length} ${query}${limit ? ' under $' + limit : ''}. The cheapest is the ${cheapest.name} at $${cheapest.price}. I’m opening it now.` },
    }));
    steps.push(step('click', 'product “' + cheapest.name + '”', 'Open the cheapest result', { meta: { url: store + '/products/' + cheapest.name.toLowerCase().replace(/\s+/g, '-') } }));
    if (wantsCart) steps.push(step('click', 'button “Add to cart”', 'Add it to your cart', { note: 'Cart now shows 1 item' }));
    if (wantsBuy) {
      steps.push(step('click', 'button “Add to cart”', 'Add it to your cart', { note: 'Cart now shows 1 item' }));
      steps.push(step('click', 'button “Place order”', 'Place the order', { kind: 'confirm', meta: { approval: 'purchase', say: cheapest.name + '|' + cheapest.price } }));
    }
    return {
      goal: wantsCart ? 'Add one product to the cart' : wantsBuy ? 'Buy one product' : 'Find a product',
      website: 'Controlled Demo Store', lookingFor: cap(query), conditions: (limit ? 'Price under $' + limit + ' · ' : '') + 'choose the cheapest',
      url: store, sessionTitle: 'Shopping on the demo store', page: { kind: 'products', items, target: 0 },
      intro: `Okay. I’ll search the demo store for ${query}${limit ? ', keep only those under $' + limit : ''}, and ${wantsCart ? 'add the cheapest one to your cart' : wantsBuy ? 'order the cheapest one once you approve' : 'open the cheapest one'}.`,
      final: wantsCart ? `Done. The ${cheapest.name}, $${cheapest.price}, is in your cart. Want me to read the reviews?`
        : wantsBuy ? `Your order for the ${cheapest.name} was placed. I’ll read you the confirmation number next.`
          : `The ${cheapest.name} ($${cheapest.price}) is open. Say “add it to my cart” to continue.`,
      steps,
    };
  }

  const q = command.replace(/[.?!]+$/, '');
  return {
    goal: 'Look something up', website: 'Web search', lookingFor: q, conditions: 'Open the most relevant result',
    url: 'search.example', sessionTitle: cap(q.split(' ').slice(0, 5).join(' ')), page: { kind: 'article', title: cap(q) },
    intro: `I’ll search the web for “${q}” and tell you what I find.`,
    final: `I opened the top result for “${q}”. It has a heading, a short introduction and a few links. Say “read it” to hear more.`,
    steps: [
      step('navigate', 'search.example', 'Open a search engine', { meta: { url: 'search.example' } }),
      step('type', 'search ← “' + q + '”', 'Search for “' + q + '”', { note: '10 results', meta: { url: 'search.example/?q=' + encodeURIComponent(q) } }),
      step('click', 'first result', 'Open the top result', { meta: { url: 'example.org/' + q.toLowerCase().split(' ').slice(0, 3).join('-') } }),
      step('describe', 'page', 'Describe the page', { kind: 'perception' }),
    ],
  };
}

// ---------- executor ----------
const timers = new Map<string, ReturnType<typeof setTimeout>>();
const msg = (role: Message['role'], text: string, extra: Partial<Message> = {}): Message => ({ id: uid('m'), role, text, at: Date.now(), ...extra });

function schedule(taskId: string, delay = 900 + Math.random() * 700) {
  clearTimeout(timers.get(taskId));
  timers.set(taskId, setTimeout(() => advance(taskId), delay));
}

function say(text: string) {
  speak(text);
}

function finish(t: Task, status: 'completed' | 'failed', text: string) {
  t.status = status;
  t.finishedAt = Date.now();
  t.outcome = text;
  if (!t.note) t.note = t.retries ? `Recovered ${t.retries === 1 ? 'once' : t.retries + ' times'} on the way` : status === 'completed' ? 'Finished without problems' : text;
  t.messages.push(msg('cight', text, { tone: status === 'completed' ? 'ok' : 'err', link: { href: '/task-detail?id=' + t.id, label: 'Task details' } }));
}

function advance(taskId: string) {
  let spoken: string | null = null;
  let again = false;
  update((s) => {
    const t = findTask(s, taskId);
    if (!t || t.status !== 'running') return;
    const ses = s.sessions.find((x) => x.id === t.sessionId);
    if (ses) ses.lastAt = Date.now();
    const cur = t.steps.find((x) => x.status === 'running' || x.status === 'pending');
    if (!cur) {
      const p = plan(t.command);
      finish(t, 'completed', p.final);
      spoken = p.final;
      return;
    }
    if (cur.status === 'pending') {
      cur.status = 'running';
      cur.at = Date.now();
      again = true;
      return;
    }
    const m = cur.meta || {};
    if (m.url) { t.url = m.url; if (ses) ses.url = m.url; }
    if (m.fail) {
      cur.status = 'failed';
      cur.error = m.fail;
      t.steps.forEach((x) => { if (x.status === 'pending') x.status = 'cancelled'; });
      const p = plan(t.command);
      t.note = m.fail.title;
      finish(t, 'failed', p.final);
      spoken = p.final;
      return;
    }
    if (m.flaky && !cur.error) {
      cur.status = 'failed';
      cur.error = { title: m.flaky.title, text: m.flaky.text };
      t.retries += 1;
      const idx = t.steps.indexOf(cur);
      t.steps.splice(idx + 1, 0, { id: uid('st'), action: m.flaky.action, target: m.flaky.target, label: m.flaky.recovered, kind: 'action', status: 'running', note: cur.note, at: Date.now() });
      again = true;
      return;
    }
    if (m.approval && !t.approval?.answer) {
      const [item, price] = (m.say || '').split('|');
      t.approval = approvalFor(m.approval, s, m.approval === 'purchase' ? { item, price } : { message: m.say || '' });
      t.status = 'awaiting';
      t.messages.push(msg('cight', 'I need your approval before I continue: ' + t.approval.title, { tone: 'warn', link: { href: '/confirm?task=' + t.id, label: 'Review request' } }));
      spoken = 'I need your approval. ' + t.approval.title + ' Say confirm or cancel.';
      return;
    }
    if (m.intervention && cur.status === 'running' && !cur.note) {
      t.intervention = m.intervention;
      t.status = 'paused';
      const text = m.intervention === 'mfa' ? 'The site needs a one-time code that only you can enter. I’ve paused until you’re done.' : 'The site is showing a security check. I don’t solve these, so I’ve paused and handed it to you.';
      t.messages.push(msg('cight', text, { tone: 'warn', link: { href: '/intervention?task=' + t.id + '&kind=' + m.intervention, label: 'Open the check' } }));
      spoken = text;
      return;
    }
    cur.status = 'done';
    if (m.say && !m.approval) {
      t.messages.push(msg('cight', m.say));
      spoken = m.say;
    }
    again = true;
  });
  if (spoken) say(spoken);
  if (again) schedule(taskId);
}

// ---------- public API ----------
export function runCommand(text: string, source: 'voice' | 'typed' = 'typed'): string | null {
  const command = text.trim();
  if (!command) return null;
  const low = command.toLowerCase().replace(/[.!?]+$/, '');
  const s0 = getState();
  const ses0 = currentSession(s0);
  const active = ses0 ? s0.tasks.find((t) => t.sessionId === ses0.id && ['running', 'awaiting', 'paused'].includes(t.status)) : null;

  if (/^(stop|cancel|stop task|cancel task|stop it)$/.test(low)) {
    if (active) stopTask(active.id);
    else say('There is no task running.');
    return null;
  }
  if (/^(repeat|repeat that|say that again|read again)$/.test(low)) {
    const last = ses0 ? [...s0.tasks.filter((t) => t.sessionId === ses0.id).flatMap((t) => t.messages)].reverse().find((m) => m.role === 'cight') : null;
    if (last) speak(last.text, { force: true });
    return null;
  }
  if (active && (low === 'confirm' || low === 'yes') && active.status === 'awaiting') { answerApproval(active.id, true); return null; }
  if (active && (low === 'no') && active.status === 'awaiting') { answerApproval(active.id, false); return null; }
  if (active && low === 'resume' && active.status === 'paused') { resumeTask(active.id); return null; }
  if (active) stopTask(active.id, true);

  const p = plan(command);
  const id = uid('task');
  update((s) => {
    let ses = currentSession(s);
    if (!ses) {
      ses = { id: uid('ses'), title: p.sessionTitle, url: p.url, profile: 'Personal', status: 'active', createdAt: Date.now(), lastAt: Date.now() };
      s.sessions.unshift(ses);
      s.currentSessionId = ses.id;
    }
    const sesRef = s.sessions.find((x) => x.id === ses!.id)!;
    if (/^New session/.test(sesRef.title)) sesRef.title = p.sessionTitle;
    sesRef.status = 'active';
    sesRef.lastAt = Date.now();
    s.sessions.forEach((x) => { if (x.id !== sesRef.id && x.status === 'active') x.status = 'inactive'; });
    s.tasks.push({
      id, sessionId: sesRef.id, command, source, status: 'running', createdAt: Date.now(),
      goal: p.goal, website: p.website, lookingFor: p.lookingFor, conditions: p.conditions, url: p.url, page: p.page,
      steps: p.steps.map((x) => ({ ...x, id: uid('st'), status: 'pending' as const })),
      messages: [msg('user', command), msg('cight', p.intro)], retries: 0,
    });
  });
  say(p.intro);
  schedule(id, 1400);
  return id;
}

export function stopTask(taskId: string, silent = false) {
  clearTimeout(timers.get(taskId));
  update((s) => {
    const t = findTask(s, taskId);
    if (!t || !['running', 'awaiting', 'paused'].includes(t.status)) return;
    t.steps.forEach((x) => { if (x.status === 'running' || x.status === 'pending') x.status = 'cancelled'; });
    t.status = 'cancelled';
    t.finishedAt = Date.now();
    t.note = 'Stopped by you';
    t.outcome = 'You stopped the task. Nothing else was clicked or typed.';
    t.messages.push(msg('notice', 'Task cancelled', { tone: 'err' }));
  });
  if (!silent) say('Stopped. Nothing else will be clicked or typed.');
}

export function answerApproval(taskId: string, yes: boolean) {
  let text = '';
  update((s) => {
    const t = findTask(s, taskId);
    if (!t || t.status !== 'awaiting' || !t.approval) return;
    t.approval.answer = yes ? 'yes' : 'no';
    const cur = t.steps.find((x) => x.status === 'running');
    if (yes) {
      if (cur) { cur.status = 'done'; cur.note = 'Approved by you'; }
      t.status = 'running';
      text = t.approval.doneYes;
      t.messages.push(msg('cight', 'Confirmed. ' + text, { tone: 'ok' }));
    } else {
      t.steps.forEach((x) => { if (x.status === 'running' || x.status === 'pending') x.status = 'cancelled'; });
      t.status = 'cancelled';
      t.finishedAt = Date.now();
      t.note = 'You declined the confirmation — nothing was changed';
      t.outcome = t.approval.doneNo;
      text = t.approval.doneNo;
      t.messages.push(msg('cight', text, { tone: 'err', link: { href: '/task-detail?id=' + t.id, label: 'Task details' } }));
    }
  });
  if (text) say(text);
  if (yes) schedule(taskId);
}

export function resumeTask(taskId: string) {
  update((s) => {
    const t = findTask(s, taskId);
    if (!t || t.status !== 'paused') return;
    const cur = t.steps.find((x) => x.status === 'running');
    if (cur) { cur.status = 'done'; cur.note = 'Completed by you'; }
    t.status = 'running';
    t.intervention = undefined;
    t.messages.push(msg('cight', 'Thanks — the check passed. Carrying on.', { tone: 'ok' }));
  });
  say('Thanks. Carrying on.');
  schedule(taskId);
}

/** Pick up tasks that were running when the page was reloaded. */
let resumed = false;
export function resumeRunningTasks() {
  if (resumed) return;
  resumed = true;
  getState().tasks.filter((t) => t.status === 'running').forEach((t) => schedule(t.id, 600));
}

export function describeAnswer(question: string) {
  const q = question.toLowerCase();
  if (/close|open|time|hour/.test(q)) return 'The page says the exhibition is open until 30 November. It doesn’t list daily opening hours.';
  if (/chart|rain/.test(q)) return 'The bar chart shows average monthly rainfall. July is highest at about 200 millimetres, then August at about 160. November to February are all below 25.';
  if (/image 2|children|second/.test(q)) return 'Image 2 shows three children jumping into a large puddle beside a parked rickshaw, in bright midday light. They are laughing, and water splashes up to their knees. The caption reads “First rain, July.”';
  if (/cookie/.test(q)) return 'I can close the cookie notice by pressing “Accept”. That only accepts cookies on this site. Say “confirm” on the assistant page if you want me to do it.';
  if (/ticket|price|buy/.test(q)) return 'There is a Buy tickets button under the chart. The page doesn’t show a price until you press it, and buying would need your approval.';
  if (/image|photo|picture/.test(q)) return 'There are three photos: a flooded street at dusk, children jumping in a puddle, and raindrops on a window with city lights behind.';
  return 'I couldn’t find anything on this page about that. Try asking about the images, the chart, or the buttons.';
}
