import { TokenMap } from '@rosen-bridge/tokens';
import { DecredNetwork } from '@rosen-network/decred/dist/client';
import { NETWORKS } from '@rosen-ui/constants';
import { UnsupportedChainError, UserDeniedTransactionSignatureError } from '@rosen-ui/wallet-api';

import { DecredWallet } from '../src';

const sampleToken = {
  tokenId: 'dcr',
  name: 'DCR',
  decimals: 8,
  type: 'native',
  residency: 'native',
  extra: {},
};

const getTokenMap = vi.fn().mockResolvedValue(new TokenMap());

const createDecredNetwork = (uri: string) =>
  new DecredNetwork({
    lockAddress: 'DsLockAddressExample',
    nextHeightInterval: 5,
    calculateFee: vi.fn(),
    getMinTransfer: vi.fn(),
    validateAddress: vi.fn().mockResolvedValue(true),
    generateLockTx: vi.fn().mockResolvedValue(uri),
  });

describe('DecredWallet', () => {
  afterEach(() => {
    (globalThis as { window?: unknown }).window = undefined;
    vi.restoreAllMocks();
  });

  /**
   * @target performTransfer should return qrcode:decred:... URI in Decred Koban QR/URI mode
   * @scenario
   * - no window.decred extension is injected
   * - performTransfer is called with a DecredNetwork instance
   * @expected
   * - delegates to DecredNetwork.generateLockTx and returns qrcode:<uri>
   */
  it('returns qrcode: URI for Decred Koban when no browser extension is injected', async () => {
    const uri = 'decred:DsLockAddressExample?amount=1.5&op_return=00aabb';
    const network = createDecredNetwork(uri);
    const wallet = new DecredWallet({ networks: [network], getTokenMap });

    expect(wallet.isAvailable()).toBe(true);
    expect(await wallet.hasConnection()).toBe(true);
    expect(await wallet.fetchAddress()).toEqual('N/A');
    expect(await wallet.fetchBalance(sampleToken)).toEqual(-100_000_000);

    const result = await wallet.performTransfer({
      amount: 150_000_000n,
      bridgeFee: 100_000n,
      fromChain: NETWORKS.decred.key,
      lockAddress: 'DsLockAddressExample',
      networkFee: 50_000n,
      toAddress: '9fRAWhdxEsTcdb8PhGNrZfwqa65zfkuYHAMmkQLcic1gdLSV5vA',
      toChain: NETWORKS.ergo.key,
      token: sampleToken,
    });

    expect(result).toEqual(`qrcode:${uri}`);
  });

  /**
   * @target performTransfer should throw UnsupportedChainError when currentNetwork is not DecredNetwork
   * @scenario
   * - instantiate DecredWallet with no matching DecredNetwork
   * @expected
   * - rejects with UnsupportedChainError
   */
  it('throws UnsupportedChainError for non-Decred network', async () => {
    const wallet = new DecredWallet({ networks: [], getTokenMap });

    await expect(
      wallet.performTransfer({
        amount: 150_000_000n,
        bridgeFee: 100_000n,
        fromChain: NETWORKS.decred.key,
        lockAddress: 'DsLockAddressExample',
        networkFee: 50_000n,
        toAddress: '9fRAWhdxEsTcdb8PhGNrZfwqa65zfkuYHAMmkQLcic1gdLSV5vA',
        toChain: NETWORKS.ergo.key,
        token: sampleToken,
      }),
    ).rejects.toThrow(UnsupportedChainError);
  });

  /**
   * @target DecredWallet should delegate to window.decred when an extension provider is present
   * @scenario
   * - mock window.decred provider
   * - connect, query address/balance, and submit transfer
   * @expected
   * - returns provider address, confirmed balance, and submitted tx hash
   */
  it('delegates to injected window.decred provider when available', async () => {
    const uri = 'decred:DsLockAddressExample?amount=2&op_return=00ccdd';
    const sendRosenBridgeData = vi.fn().mockResolvedValue({ hash: 'ab'.repeat(32) });
    const mockClient = {
      getAddress: vi.fn().mockResolvedValue('DsUserAddressExample'),
      getBalance: vi.fn().mockResolvedValue({ confirmed: 250_000_000 }),
      sendRosenBridgeData,
    };
    (globalThis as { window?: Window }).window = {
      decred: {
        connect: vi.fn().mockResolvedValue(mockClient),
        isLocked: vi.fn().mockResolvedValue(false),
      },
    } as unknown as Window;

    const network = createDecredNetwork(uri);
    const wallet = new DecredWallet({ networks: [network], getTokenMap });

    await wallet.performConnect();
    expect(await wallet.hasConnection()).toBe(true);
    expect(await wallet.fetchAddress()).toEqual('DsUserAddressExample');
    expect(await wallet.fetchBalance(sampleToken)).toEqual(250_000_000);

    const txHash = await wallet.performTransfer({
      amount: 200_000_000n,
      bridgeFee: 100_000n,
      fromChain: NETWORKS.decred.key,
      lockAddress: 'DsLockAddressExample',
      networkFee: 50_000n,
      toAddress: '9fRAWhdxEsTcdb8PhGNrZfwqa65zfkuYHAMmkQLcic1gdLSV5vA',
      toChain: NETWORKS.ergo.key,
      token: sampleToken,
    });

    expect(sendRosenBridgeData).toHaveBeenCalledWith({ uri });
    expect(txHash).toEqual('ab'.repeat(32));

    sendRosenBridgeData.mockRejectedValueOnce(new Error('User rejected signature request'));
    await expect(
      wallet.performTransfer({
        amount: 200_000_000n,
        bridgeFee: 100_000n,
        fromChain: NETWORKS.decred.key,
        lockAddress: 'DsLockAddressExample',
        networkFee: 50_000n,
        toAddress: '9fRAWhdxEsTcdb8PhGNrZfwqa65zfkuYHAMmkQLcic1gdLSV5vA',
        toChain: NETWORKS.ergo.key,
        token: sampleToken,
      }),
    ).rejects.toThrow(UserDeniedTransactionSignatureError);
  });
});
