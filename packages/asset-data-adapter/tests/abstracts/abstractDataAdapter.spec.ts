import { TokenMap } from '@rosen-bridge/tokens';

import type { AssetBalance } from '../../lib/types';
import {
  sampleTokenMapConfig,
  sampleTokenMapConfigWithDuplicateTokenId,
  TestAdapter,
} from '../mocked';

describe('AbstractDataAdapter', () => {
  describe('fetch', () => {
    /**
     * @target should aggregate balances after unwrapping decimals and group by assetId
     * @scenario
     * - define two addresses (addr1, addr2) with balances:
     *   - addr1 has token0=100n, token1=100n and token2=200n
     *   - addr2 has token0=300n and token1=50n
     * - tokenMap contains both token1 and token2
     * - call fetch()
     * @expected
     * - result groups balances by assetId and ignore token0 and also ignore tokens by zero amount
     * - tokens of the chain without balance have an empty list
     */
    it('should aggregate balances after unwrapping decimals and group by assetId', async () => {
      const tokenMap = new TokenMap();
      await tokenMap.updateConfigByJson(sampleTokenMapConfig);

      const adapter = new TestAdapter(['addr1', 'addr2'], tokenMap);

      // fetch tokens that exists on the tokenMap
      const result: AssetBalance = await adapter.fetch();

      expect(result).toEqual({
        token1: [
          // in results decimals length not changed for token1
          { address: 'addr1', balance: 100n },
          { address: 'addr2', balance: 50n },
        ],
        ergo_token2: [
          // in results wrapped decimals length to 3 for token2
          // and used ergo token-id for token2 in this results
          { address: 'addr1', balance: 200n },
        ],
        // tokens of the chain without any balance map to an empty list
        ergo_token3: [],
        ergo_token4: [],
      });
    });

    /**
     * @target should return empty balance for a token-id accidentally duplicated on another chain
     * @scenario
     * - tokenMap contains token3 which belongs to another chain
     * - its mapped id is cardano_token3
     * - on the native chain there also exists a token with the same id cardano_token3
     * - address balance includes some of cardano_token3 token value
     * - call fetch()
     * @expected
     * - result must return empty balance for cardano_token3 since it is associated with another chain
     * - the only key is the chain's own token (token3) with an empty list
     */
    it('should return empty balance for a token-id accidentally duplicated on another chain', async () => {
      const tokenMap = new TokenMap();
      await tokenMap.updateConfigByJson(sampleTokenMapConfigWithDuplicateTokenId);

      const adapter = new TestAdapter(['addr1', 'addr2'], tokenMap);

      // fetch tokens that exists on the tokenMap but on the another chain
      const result: AssetBalance = await adapter.fetch();

      expect(result).toEqual({ token3: [] });
    });

    /**
     * @target should map a zero-balance token to an empty list
     * @dependencies
     * - TestAdapter
     * - TokenMap
     * - getAddressAssets (mocked)
     * @scenario
     * - getAddressAssets returns token1 of the chain with balance 0n
     * - call fetch()
     * @expected
     * - token1 key exists with an empty list
     * - no zero-balance entry is produced
     */
    it('should map a zero-balance token to an empty list', async () => {
      const tokenMap = new TokenMap();
      await tokenMap.updateConfigByJson(sampleTokenMapConfig);
      const adapter = new TestAdapter(['addr1'], tokenMap);
      adapter.getAddressAssets = vi.fn().mockResolvedValue([{ assetId: 'token1', balance: 0n }]);

      const result: AssetBalance = await adapter.fetch();

      expect(result.token1).toEqual([]);
    });

    /**
     * @target should map a token not returned by any address to an empty list
     * @dependencies
     * - TestAdapter
     * - TokenMap
     * - getAddressAssets (mocked)
     * @scenario
     * - getAddressAssets returns no assets
     * - call fetch()
     * @expected
     * - every token of the chain in the token map has an empty list
     */
    it('should map a token not returned by any address to an empty list', async () => {
      const tokenMap = new TokenMap();
      await tokenMap.updateConfigByJson(sampleTokenMapConfig);
      const adapter = new TestAdapter(['addr1'], tokenMap);
      adapter.getAddressAssets = vi.fn().mockResolvedValue([]);

      const result: AssetBalance = await adapter.fetch();

      expect(result).toEqual({
        token1: [],
        ergo_token2: [],
        ergo_token3: [],
        ergo_token4: [],
      });
    });

    /**
     * @target should list only holding address when another has zero balance
     * @dependencies
     * - TestAdapter
     * - TokenMap
     * - getAddressAssets (mocked)
     * @scenario
     * - addr1 holds token1 (100n), addr2 holds token1 with balance 0n
     * - call fetch()
     * @expected
     * - token1 has only the addr1 entry
     */
    it('should list only holding address when another has zero balance', async () => {
      const tokenMap = new TokenMap();
      await tokenMap.updateConfigByJson(sampleTokenMapConfig);
      const adapter = new TestAdapter(['addr1', 'addr2'], tokenMap);
      adapter.getAddressAssets = vi
        .fn()
        .mockImplementation(async (address: string) => [
          { assetId: 'token1', balance: address === 'addr1' ? 100n : 0n },
        ]);

      const result: AssetBalance = await adapter.fetch();

      expect(result.token1).toEqual([{ address: 'addr1', balance: 100n }]);
    });
  });

  describe('getTotalSupplies', () => {
    const tokenIds = ['tokenA', 'tokenB', 'tokenC'];
    const setup = async () => {
      const mockTokenMap = new TokenMap();
      await mockTokenMap.updateConfigByJson(sampleTokenMapConfig);
      const logger = { error: vi.fn(), debug: vi.fn(), info: vi.fn(), warn: vi.fn() };
      const adapter = new TestAdapter(['0xAddress'], mockTokenMap, logger as never);
      return { adapter, logger };
    };

    /**
     * @target should return raw totalSupply of all given tokens
     * @scenario
     * - call getTotalSupplies with three token ids
     * @expected
     * - getRawTotalSupply is called for each token id
     * - raw total supply of every given token is returned
     */
    it('should return raw totalSupply of all given tokens', async () => {
      const { adapter } = await setup();
      const spy = vi.spyOn(adapter, 'getRawTotalSupply');

      const result = await adapter.getTotalSupplies(tokenIds);

      expect(spy.mock.calls.map((c) => (c as unknown[])[0])).toEqual(tokenIds);
      expect(result).toEqual(tokenIds.map((assetId) => ({ assetId, totalSupply: 5000n })));
    });

    /**
     * @target should return empty list when no token id is given
     * @scenario
     * - call getTotalSupplies with an empty list
     * @expected
     * - getRawTotalSupply is not called and result is an empty list
     */
    it('should return empty list when no token id is given', async () => {
      const { adapter } = await setup();
      const spy = vi.spyOn(adapter, 'getRawTotalSupply');

      await expect(adapter.getTotalSupplies([])).resolves.toEqual([]);
      expect(spy).not.toHaveBeenCalled();
    });

    /**
     * @target should skip a failing token and return the others
     * @scenario
     * - getRawTotalSupply throws for the second token
     * @expected
     * - other tokens are returned and logger.error is called once with the failing token id
     */
    it('should skip a failing token and return the others', async () => {
      const { adapter, logger } = await setup();
      adapter.getRawTotalSupply = vi.fn().mockImplementation(async (tokenId: string) => {
        if (tokenId === tokenIds[1]) throw new Error('rate limit');
        return 5000n;
      });

      const result = await adapter.getTotalSupplies(tokenIds);

      expect(result.map((r) => r.assetId)).toEqual([tokenIds[0], tokenIds[2]]);
      expect(logger.error).toHaveBeenCalledTimes(1);
      expect(logger.error.mock.calls[0][0]).toContain(tokenIds[1]);
    });

    /**
     * @target should return empty list and not throw when all tokens fail
     * @scenario
     * - getRawTotalSupply always throws
     * @expected
     * - result is an empty list
     */
    it('should return empty list and not throw when all tokens fail', async () => {
      const { adapter } = await setup();
      adapter.getRawTotalSupply = vi.fn().mockRejectedValue(new Error());

      await expect(adapter.getTotalSupplies(tokenIds)).resolves.toEqual([]);
    });
  });
});
