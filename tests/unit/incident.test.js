import { advance, nearestNurses, openIncident, severityOf, RULES } from '../../src/net/incident.js';

const member = { id: 'M1', at: { lat: 39.95, lng: -75.16 }, sponsor: 'S1', familyAllowed: true, family: ['F1'] };
const nurses = [
  { id: 'N1', onDuty: true, at: { lat: 39.951, lng: -75.161 } },
  { id: 'N2', onDuty: true, at: { lat: 39.96, lng: -75.17 } },
  { id: 'N3', onDuty: true, at: { lat: 39.97, lng: -75.18 } },
  { id: 'N4', onDuty: true, at: { lat: 40.2, lng: -75.5 } },
  { id: 'N5', onDuty: false, at: { lat: 39.9501, lng: -75.1601 } },
];

describe('severity', () => {
  it('rates readings', () => {
    expect(severityOf({ bpm: 72, breaths: 14, spo2: 98 })).toBe('watch');
    expect(severityOf({ bpm: 48, breaths: 14, spo2: 98 })).toBe('warning');
    expect(severityOf({ bpm: 38, breaths: 14, spo2: 98 })).toBe('critical');
    expect(severityOf({ bpm: 38, breaths: 5, spo2: 80 })).toBe('emergency');
  });
});

describe('nearest NURSEs', () => {
  it('skips off-duty and keeps the 3 closest', () => {
    expect(nearestNurses(nurses, member.at).map(n => n.id)).toEqual(['N1', 'N2', 'N3']);
  });
});

describe('escalation', () => {
  const start = () => {
    let inc = openIncident({ member, reading: { bpm: 38, breaths: 5, spo2: 80 } });
    inc = advance(inc, { type: 'validate' }).incident;
    return advance(inc, { type: 'wake_timeout' }, { nurses, member });
  };

  it('alerts 3 NURSEs, sponsor and family at once on code red', () => {
    const { incident, actions } = start();
    expect(incident.status).toBe('alerting');
    expect(actions.filter(a => a.role === 'nurse')).toHaveLength(3);
    expect(actions.some(a => a.role === 'sponsor')).toBe(true);
    expect(actions.some(a => a.role === 'family')).toBe(true);
  });

  it('ignores an unverified NURSE', () => {
    const { incident } = start();
    const r = advance(incident, { type: 'nurse_ack', nurse: 'N2', verified: false, narcan: true });
    expect(r.incident.status).toBe('alerting');
    expect(r.actions[0].type).toBe('reject');
  });

  it('approves the first 2 verified, calls 911 once, stands the third by', () => {
    let { incident } = start();
    const a = advance(incident, { type: 'nurse_ack', nurse: 'N2', verified: true, narcan: true });
    expect(a.actions.map(x => x.type)).toEqual(['approve', 'route', 'call_911']);
    const b = advance(a.incident, { type: 'nurse_ack', nurse: 'N1', verified: true, narcan: true });
    expect(b.actions.map(x => x.type)).toEqual(['approve', 'route']);
    const c = advance(b.incident, { type: 'nurse_ack', nurse: 'N3', verified: true, narcan: true });
    expect(c.actions[0].type).toBe('standby');
    expect(RULES.acceptFirst).toBe(2);
  });

  it('escalates to 911 when every NURSE declines', () => {
    let { incident } = start();
    for (const id of ['N1', 'N2']) incident = advance(incident, { type: 'nurse_decline', nurse: id }).incident;
    const r = advance(incident, { type: 'nurse_decline', nurse: 'N3' });
    expect(r.incident.status).toBe('escalating');
    expect(r.actions.some(a => a.type === 'call_911')).toBe(true);
  });

  it('stands down when the member answers', () => {
    let inc = openIncident({ member, reading: { bpm: 45, breaths: 9, spo2: 91 } });
    inc = advance(inc, { type: 'validate' }).incident;
    expect(advance(inc, { type: 'wake_answered' }).incident.status).toBe('false_alarm');
  });
});
