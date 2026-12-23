import { Binance as BinanceIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig, type NetworkSDK } from '@rosen-network/base/dist/network';
import type { generateLockTx } from '@rosen-network/evm';
import { NETWORKS } from '@rosen-ui/constants';

export type BinanceNetworkConfig = NetworkConfig;

export type BinanceNetworkSDK = NetworkSDK & {
  generateLockTx: ReturnType<typeof generateLockTx>;
};

export class BinanceNetwork extends Network<BinanceNetworkConfig, BinanceNetworkSDK> {
  public label = NETWORKS.binance.label;

  public logo = BinanceIcon;

  public name = NETWORKS.binance.key;

  public generateLockTx = this.sdk.generateLockTx;

  public toSafeAddress = (address: string): string => {
    return address.toLowerCase();
  };
}
