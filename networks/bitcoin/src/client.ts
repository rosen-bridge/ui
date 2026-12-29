import { Bitcoin as BitcoinIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig } from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './generateLockTx';

type BitcoinNetworkConfig = NetworkConfig & {
  esploraUrl: string;
  generateLockTx: ReturnType<typeof generateLockTx>;
  finalizeTransaction: (signedPsbtBase64: string) => Promise<string>;
};

export class BitcoinNetwork extends Network<BitcoinNetworkConfig> {
  public label = NETWORKS.bitcoin.label;

  public logo = BitcoinIcon;

  public name = NETWORKS.bitcoin.key;

  public generateLockTx: BitcoinNetworkConfig['generateLockTx'] = (...args) => {
    return this.config.generateLockTx(...args);
  };

  public finalizeTransaction: BitcoinNetworkConfig['finalizeTransaction'] = (...args) => {
    return this.config.finalizeTransaction(...args);
  };

  /**
   * submits a finalized transaction
   * @param transactionHex raw transaction in hex format
   * @returns transaction id
   */
  public submitTransaction = async (transactionHex: string): Promise<string> => {
    const response = await fetch(`${this.config.esploraUrl}/api/tx`, {
      method: 'POST',
      body: transactionHex,
    });

    const body = await response.text();

    if (!response.ok) throw new Error(body);

    return body;
  };
}
