import { Ethereum as EthereumIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig, type NetworkSDK } from '@rosen-network/base/dist/network';
import type { generateLockTx } from '@rosen-network/evm';
import { NETWORKS } from '@rosen-ui/constants';

export type EthereumNetworkConfig = NetworkConfig;

export type EthereumNetworkSDK = NetworkSDK & {
  generateLockTx: ReturnType<typeof generateLockTx>;
};

export class EthereumNetwork extends Network<EthereumNetworkConfig, EthereumNetworkSDK> {
  public label = NETWORKS.ethereum.label;

  public logo = EthereumIcon;

  public name = NETWORKS.ethereum.key;

  public generateLockTx = this.sdk.generateLockTx;

  public toSafeAddress = (address: string): string => {
    return address.toLowerCase();
  };
}
