import { describe, it, expect, jest } from '@jest/globals';
import { exportTaskpaper } from '../../tools/primitives/exportTaskpaper';

const RUN = process.env.OMNIFOCUS_TEST === '1';

const integration = RUN ? describe : describe.skip;

integration('export_taskpaper (live integration)', () => {
  jest.setTimeout(300_000);

  it('exports the whole database when no record is named', async () => {
    const result = await exportTaskpaper(undefined, true);

    expect(result.error).toBeUndefined();
    expect(result.success).toBe(true);
    expect(result.taskpaper).toContain('# OmniFocus Export');
  });
});
