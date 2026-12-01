import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

describe.skipIf(!process.env['PGHOST'])('draft message column privileges', () => {
  const can = (column: string, privilege: string) => execFileSync('psql', ['-Atqc',
    `SELECT has_column_privilege('authenticated','public.room_messages','${column}','${privilege}')`,
  ], { encoding: 'utf8' }).trim() === 't';

  it.each(['id', 'artist_id', 'sender_name', 'sender_email', 'body', 'piece_id', 'created_at', 'read_at'])
    ('allows Studio to read %s', column => expect(can(column, 'SELECT')).toBe(true));
  it.each(['sender_ip', 'sender_user_id'])
    ('does not let artists read %s', column => expect(can(column, 'SELECT')).toBe(false));
  it('allows updating read_at only', () => {
    expect(can('read_at', 'UPDATE')).toBe(true);
    for (const column of ['id', 'artist_id', 'sender_name', 'sender_email', 'body', 'piece_id', 'created_at', 'sender_ip', 'sender_user_id']) {
      expect(can(column, 'UPDATE')).toBe(false);
    }
  });
});