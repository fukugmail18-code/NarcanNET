/**
 * NarcanNET incident engine.
 *
 * Escalation is plain, deterministic code. The three AIs narrate, restyle the page and talk to people,
 * but they never decide who is alerted or when 911 is called: this module does. That is the non-LLM fail-safe.
 *
 * Everything here is pure: each function takes state and returns new state plus the actions to carry out.
 * All data in the demo is simulated.
 */

export const INCIDENT = ['new', 'validating', 'alerting', 'acknowledged', 'escalating', 'resolved', 'false_alarm', 'failed'];
export const SEVERITY = ['watch', 'warning', 'critical', 'emergency'];
export const MESSAGE = ['queued', 'sent', 'delivered', 'failed', 'acknowledged', 'expired'];
export const RESPONDER = ['notified', 'acknowledged', 'en_route', 'arrived', 'unavailable'];

/** Thresholds. Real values need medical review before anyone relies on them. */
export const RULES = {
  bpmLow: 50,
  bpmCritical: 40,
  breathsLow: 10,
  breathsCritical: 6,
  spo2Low: 92,
  spo2Critical: 85,
  wakeSeconds: 30,       // time the wearer has to answer the phone prompt
  checkInGraceMinutes: 15,
  notifyNearest: 3,      // NURSEs alerted
  acceptFirst: 2,        // NURSEs approved (first verified, closest)
};

/** Severity of one reading. */
export function severityOf({ bpm, breaths, spo2 }, rules = RULES) {
  const critical = bpm <= rules.bpmCritical || breaths <= rules.breathsCritical || spo2 <= rules.spo2Critical;
  const low = [bpm <= rules.bpmLow, breaths <= rules.breathsLow, spo2 <= rules.spo2Low].filter(Boolean).length;
  if (critical && low >= 2) return 'emergency';
  if (critical) return 'critical';
  if (low >= 1) return 'warning';
  return 'watch';
}

/** Distance in miles between two { lat, lng } points. */
export function miles(a, b) {
  const r = 3958.8, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(h));
}

/** The n closest NURSEs on duty to a location, nearest first. */
export function nearestNurses(nurses, at, n = RULES.notifyNearest) {
  return nurses
    .filter(x => x.onDuty)
    .map(x => ({ ...x, miles: miles(x.at, at) }))
    .sort((a, b) => a.miles - b.miles)
    .slice(0, n);
}

let seq = 0;
/** A new incident for a member whose reading or missed check-in looks wrong. */
export function openIncident({ member, reading = null, reason = 'vitals', now = 0 }) {
  seq += 1;
  return {
    id: `INC-${String(now).slice(-6)}-${seq}`,
    member: member.id,
    at: member.at,
    reason,
    status: 'new',
    severity: reading ? severityOf(reading) : 'warning',
    opened: now,
    responders: [],
    messages: [],
    log: [{ t: now, text: `Opened (${reason})` }],
  };
}

const step = (incident, status, now, text, extra = {}) => ({
  ...incident, ...extra, status, log: [...incident.log, { t: now, text }],
});

/**
 * Move an incident forward on one event. Returns { incident, actions }.
 * Events: wake_prompt, wake_answered, wake_timeout, nurse_ack, nurse_decline, nurse_arrived, resolved, false_alarm.
 * Actions are what the caller must do: { type: 'prompt_member' | 'notify' | 'approve' | 'call_911' | 'route' | ... }.
 */
export function advance(incident, event, ctx = {}) {
  const now = ctx.now ?? 0;
  const done = ['resolved', 'false_alarm', 'failed'];
  if (done.includes(incident.status)) return { incident, actions: [] };

  switch (event.type) {
    case 'validate':
      return {
        incident: step(incident, 'validating', now, 'Phone prompt sent to the member'),
        actions: [{ type: 'prompt_member', member: incident.member, seconds: RULES.wakeSeconds }],
      };

    case 'wake_answered':
      return { incident: step(incident, 'false_alarm', now, 'Member answered: false alarm'), actions: [{ type: 'stand_down' }] };

    case 'wake_timeout':
    case 'missed_check_in': {
      // Code red: sponsor, family and the nearest NURSEs are told at the same moment.
      const near = nearestNurses(ctx.nurses ?? [], incident.at);
      const member = ctx.member ?? {};
      const notify = [
        ...near.map(n => ({ type: 'notify', to: n.id, role: 'nurse', channel: 'push', miles: n.miles })),
        ...(member.sponsor ? [{ type: 'notify', to: member.sponsor, role: 'sponsor', channel: 'sms' }] : []),
        ...(member.familyAllowed ? (member.family ?? []).map(f => ({ type: 'notify', to: f, role: 'family', channel: 'sms' })) : []),
      ];
      const responders = near.map(n => ({ id: n.id, miles: n.miles, status: 'notified', verified: false }));
      const messages = notify.map(a => ({ to: a.to, channel: a.channel, status: 'queued' }));
      return {
        incident: step(incident, 'alerting', now, `Code red: ${near.length} NURSEs, sponsor and family alerted`,
          { severity: incident.severity === 'watch' ? 'critical' : incident.severity, responders, messages }),
        actions: notify,
      };
    }

    case 'nurse_ack': {
      // Only a NURSE who passed the fingerprint check and has Narcan on hand counts.
      if (!event.verified || !event.narcan) return { incident, actions: [{ type: 'reject', to: event.nurse, why: 'not verified' }] };
      const responders = incident.responders.map(r => (r.id === event.nurse ? { ...r, status: 'acknowledged', verified: true, ackAt: now } : r));
      const approved = responders.filter(r => r.status !== 'notified' && r.status !== 'unavailable');
      if (approved.length > RULES.acceptFirst) {
        // Two already approved: thank this one and keep them on standby.
        return { incident: { ...incident, responders: incident.responders.map(r => (r.id === event.nurse ? { ...r, status: 'unavailable', standby: true } : r)) }, actions: [{ type: 'standby', to: event.nurse }] };
      }
      const actions = [{ type: 'approve', to: event.nurse }, { type: 'route', to: event.nurse, from: event.at, dest: incident.at }];
      // First confirmed contact: 911 hears from us with the full picture.
      const first = approved.length === 1;
      if (first) actions.push({ type: 'call_911', incident: incident.id, at: incident.at, responders: 1 });
      return { incident: step({ ...incident, responders }, 'acknowledged', now, `NURSE ${event.nurse} approved${first ? '; 911 informed' : ''}`), actions };
    }

    case 'nurse_decline': {
      const responders = incident.responders.map(r => (r.id === event.nurse ? { ...r, status: 'unavailable' } : r));
      const left = responders.filter(r => r.status === 'notified').length;
      const anyone = responders.some(r => ['acknowledged', 'en_route', 'arrived'].includes(r.status));
      if (!left && !anyone) {
        return { incident: step({ ...incident, responders }, 'escalating', now, 'No NURSE available: widening the circle, 911 called'), actions: [{ type: 'call_911', incident: incident.id, at: incident.at, responders: 0 }, { type: 'widen' }] };
      }
      return { incident: { ...incident, responders }, actions: [] };
    }

    case 'nurse_en_route':
    case 'nurse_arrived': {
      const status = event.type === 'nurse_arrived' ? 'arrived' : 'en_route';
      const responders = incident.responders.map(r => (r.id === event.nurse ? { ...r, status } : r));
      const actions = status === 'arrived' ? [{ type: 'guide_narcan', to: event.nurse }] : [];
      return { incident: step({ ...incident, responders }, incident.status, now, `NURSE ${event.nurse} ${status.replace('_', ' ')}`), actions };
    }

    case 'ack_timeout':
      if (incident.status === 'alerting') {
        return { incident: step(incident, 'escalating', now, 'Nobody answered in time: 911 called, next NURSEs alerted'), actions: [{ type: 'call_911', incident: incident.id, at: incident.at, responders: 0 }, { type: 'widen' }] };
      }
      return { incident, actions: [] };

    case 'resolved':
      return { incident: step(incident, 'resolved', now, event.note ?? 'Member responsive, handed to EMS'), actions: [] };

    case 'false_alarm':
      return { incident: step(incident, 'false_alarm', now, 'Marked false alarm'), actions: [{ type: 'stand_down' }] };

    default:
      return { incident, actions: [] };
  }
}

/** Narcan steps the AI reads out once a NURSE is on scene. Wording needs medical review. */
export const NARCAN_STEPS = [
  'Shout their name and rub their breastbone hard. No answer? Keep going.',
  'Call out: "NarcanNET NURSE, I have Narcan." 911 already knows you are here.',
  'Lay them on their back. Tilt the head back, support the neck.',
  'Nozzle in one nostril until your fingers touch the nose. Press the plunger firmly.',
  'Roll them onto their side (recovery position). Stay with them.',
  'No breathing change after 2–3 minutes? Give the second dose in the other nostril.',
  'Stay until EMS arrives. Tell them the time of each dose.',
];
