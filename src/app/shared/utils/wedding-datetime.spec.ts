import { WEDDING_INFO } from '../constants/identity/wedding.constant';
import { formatLongDate } from './wedding-datetime';

describe('wedding datetime', () => {
  it('builds the confirmation deadline label from the deadline instant', () => {
    expect(formatLongDate('2026-11-20T23:59:59-05:00')).toBe('20 de noviembre de 2026');
    expect(WEDDING_INFO.confirmation.deadlineLabel).toBe('20 de noviembre de 2026');
  });
});
