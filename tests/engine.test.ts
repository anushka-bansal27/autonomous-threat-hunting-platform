import test from 'node:test';
import assert from 'node:assert/strict';
import { rules, runDetection } from '../src/lib/detection/index.ts';

test('Detection engine has 15 active MITRE ATT&CK rules', () => {
  assert.equal(rules.length, 15);
});

test('RUL-01 detects brute force followed by successful login', () => {
  const now = Date.now();
  const events = [
    { id: '1', event_type: 'LOGIN_FAILED', user: 'alice', timestamp: new Date(now - 60000), severity: 'MEDIUM' },
    { id: '2', event_type: 'LOGIN_FAILED', user: 'alice', timestamp: new Date(now - 30000), severity: 'MEDIUM' },
    { id: '3', event_type: 'LOGIN_SUCCESS', user: 'alice', timestamp: new Date(now), severity: 'HIGH' },
  ] as any[];

  const result = runDetection(events);
  assert.ok(result);
  assert.equal(result.rule.id, 'RUL-01');
  assert.equal(result.triggerEvent.id, '3');
});

test('RUL-06 detects Kerberoasting TGS ticket anomaly', () => {
  const events = [
    {
      id: 'k1',
      event_type: 'KERBEROS_TGS_REQ',
      user: 'svc_sql',
      timestamp: new Date(),
      severity: 'HIGH',
    },
  ] as any[];

  const result = runDetection(events);
  assert.ok(result);
  assert.equal(result.rule.id, 'RUL-06');
});

test('Benign events do not trigger any detection rule', () => {
  const events = [
    {
      id: 'b1',
      event_type: 'LOGIN_SUCCESS',
      user: 'bob',
      timestamp: new Date(),
      severity: 'LOW',
    },
  ] as any[];

  const result = runDetection(events);
  assert.equal(result, null);
});
