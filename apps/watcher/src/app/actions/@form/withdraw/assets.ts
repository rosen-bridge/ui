import type { ApiAddressAssetsResponse } from '@/types/api';

type ReadPage = (
  key: [string, { offset: number; limit: number }],
) => Promise<ApiAddressAssetsResponse>;

/** Keep a complete withdrawal list in SWR, never an individual page. */
export const loadAssets = async (url: string, readPage: ReadPage) => {
  const items: ApiAddressAssetsResponse['items'] = [];
  const seen = new Set<string>();
  let total: number | undefined;

  do {
    const page = await readPage([url, { offset: items.length, limit: 20 }]);
    total ??= page.total;
    if (
      !Number.isSafeInteger(total) ||
      total !== page.total ||
      items.length + page.items.length > total ||
      (!page.items.length && items.length < total)
    ) {
      throw new Error('Inconsistent asset page');
    }

    for (const asset of page.items) {
      if (seen.has(asset.tokenId)) throw new Error('Repeated asset across pages');
      seen.add(asset.tokenId);
      items.push(asset);
    }
  } while (items.length < total);

  return { items, total };
};
