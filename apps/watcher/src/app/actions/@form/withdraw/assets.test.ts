import { describe, expect, it, vi } from 'vitest';

import { loadAssets } from './assets';

const asset = (id: number) => ({
  tokenId: String(id),
  amount: id,
  decimals: 0,
  isNativeToken: false,
});

describe('withdrawal assets', () => {
  it.each([0, 1, 20, 21, 40, 43])('reads exactly the pages needed for %i assets', async (total) => {
    const items = Array.from({ length: total }, (_, id) => asset(id));
    const offsets: number[] = [];
    const result = await loadAssets('/assets', async ([url, { offset, limit }]) => {
      expect(url).toBe('/assets');
      expect(limit).toBe(20);
      offsets.push(offset);
      return { total, items: items.slice(offset, offset + limit) };
    });
    expect(result).toEqual({ items, total });
    expect(offsets).toEqual(
      Array.from({ length: Math.max(1, Math.ceil(total / 20)) }, (_, i) => i * 20),
    );
  });

  it('advances by returned rows even for short pages and zero balances', async () => {
    const result = await loadAssets('/assets', async ([, { offset }]) => ({
      total: 3,
      items: [asset(offset)],
    }));
    expect(result).toEqual({ items: [asset(0), asset(1), asset(2)], total: 3 });
  });

  it.each([
    { total: 2, items: [] },
    { total: 2, items: [asset(1)] },
    { total: 3, items: [asset(2)] },
    { total: 2, items: [asset(2), asset(3)] },
  ])('rejects inconsistent second pages', async (page) => {
    const read = vi
      .fn()
      .mockResolvedValueOnce({ total: 2, items: [asset(1)] })
      .mockResolvedValueOnce(page);
    await expect(loadAssets('/assets', read)).rejects.toThrow();
    expect(read).toHaveBeenCalledTimes(2);
  });

  it('starts fresh after a failed page even when a previously selected token disappears', async () => {
    const read = vi
      .fn()
      .mockResolvedValueOnce({ total: 2, items: [asset(1)] })
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce({ total: 1, items: [asset(2)] });
    await expect(loadAssets('/assets', read)).rejects.toThrow('offline');
    await expect(loadAssets('/assets', read)).resolves.toEqual({ items: [asset(2)], total: 1 });
    expect(read).toHaveBeenLastCalledWith(['/assets', { offset: 0, limit: 20 }]);
  });
});
