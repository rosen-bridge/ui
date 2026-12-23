import type { Network as NetworkName, RosenAmountValue } from '@rosen-ui/types';

import type { CalculateFee } from './calculateFeeCreator';
import type { getMinTransferCreator } from './getMinTransferCreator';

/**
 * Fetches the native token balance of an address
 * @returns this is a UNWRAPPED-VALUE amount
 */
export type GetAddressBalance = (address: string) => Promise<bigint>;

export type NetworkMaxTransferParams = {
  balance: RosenAmountValue;
  isNative: boolean;
  eventData: {
    toChain: NetworkName;
    fromAddress: string;
    toAddress: string;
  };
};

export type NetworkConfig = {
  nextHeightInterval: number;
  lockAddress: string;
};

export type NetworkSDK = {
  calculateFee: CalculateFee;
  /**
   * Leave it out for networks that cannot fetch an address balance
   */
  getAddressBalance?: GetAddressBalance;
  /**
   * Leave it out for networks that have no max transfer limit
   */
  getMaxTransfer?(params: NetworkMaxTransferParams): Promise<RosenAmountValue>;
  getMinTransfer: ReturnType<ReturnType<typeof getMinTransferCreator>>;
  validateAddress(chain: NetworkName, walletAddress: string): Promise<boolean>;
};

export type NetworkSDKLoader<SDK extends NetworkSDK = NetworkSDK> = () => Promise<SDK>;

export type NetworkOptions<
  Config extends NetworkConfig = NetworkConfig,
  SDK extends NetworkSDK = NetworkSDK,
> = Config & {
  sdkLoader: NetworkSDKLoader<SDK>;
};

export abstract class Network<
  Config extends NetworkConfig = NetworkConfig,
  SDK extends NetworkSDK = NetworkSDK,
> {
  public abstract label: string;

  public lockAddress: string;

  public abstract logo: string;

  public abstract name: NetworkName;

  public nextHeightInterval: number;

  protected sdk = new Proxy({} as SDK, {
    get:
      (_, key) =>
      (...args: unknown[]) =>
        this.config.sdkLoader().then((sdk: NetworkSDK) => Reflect.get(sdk, key)?.(...args)),
  });

  constructor(protected config: NetworkOptions<Config, SDK>) {
    this.nextHeightInterval = config.nextHeightInterval;
    this.lockAddress = config.lockAddress;
  }

  public calculateFee: CalculateFee = (...args) => {
    return this.sdk.calculateFee(...args);
  };

  /**
   * Only defined by networks whose sdk provides it
   */
  public getAddressBalance?: GetAddressBalance;

  public getMaxTransfer = async (params: NetworkMaxTransferParams): Promise<RosenAmountValue> => {
    return (await this.sdk.getMaxTransfer?.(params)) ?? BigInt(Number.MAX_VALUE);
  };

  public getMinTransfer: NetworkSDK['getMinTransfer'] = (...args) => {
    return this.sdk.getMinTransfer(...args);
  };

  public toSafeAddress = (address: string): string => {
    return address;
  };

  public validateAddress = (walletAddress: string): Promise<boolean> => {
    return this.sdk.validateAddress(this.name, walletAddress);
  };
}
