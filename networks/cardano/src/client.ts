import { Cardano as CardanoIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig, type NetworkSDK } from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './generateLockTx';
import type { decodeWasmValue, setTxWitnessSet } from './utils';

export type CardanoNetworkConfig = NetworkConfig;

export type CardanoNetworkSDK = NetworkSDK & {
  decodeWasmValue: typeof decodeWasmValue;
  generateLockTx: ReturnType<typeof generateLockTx>;
  setTxWitnessSet: typeof setTxWitnessSet;
};

export class CardanoNetwork extends Network<CardanoNetworkConfig, CardanoNetworkSDK> {
  public label = NETWORKS.cardano.label;

  public logo = CardanoIcon;

  public name = NETWORKS.cardano.key;

  public decodeWasmValue = this.sdk.decodeWasmValue;

  public generateLockTx = this.sdk.generateLockTx;

  public setTxWitnessSet = this.sdk.setTxWitnessSet;
}
