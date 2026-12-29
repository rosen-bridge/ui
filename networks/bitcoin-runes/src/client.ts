import { BitcoinRunes as BitcoinRunesIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig } from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './generateLockTx';

type BitcoinRunesNetworkConfig = NetworkConfig & {
  esploraUrl: string;
  generateLockTx: ReturnType<typeof generateLockTx>;
  finalizeTransaction: (signedPsbtBase64: string) => Promise<string>;
};

export class BitcoinRunesNetwork extends Network<BitcoinRunesNetworkConfig> {
  public label = NETWORKS['bitcoin-runes'].label;

  public logo = BitcoinRunesIcon;

  public name = NETWORKS['bitcoin-runes'].key;

  public generateLockTx: BitcoinRunesNetworkConfig['generateLockTx'] = (...args) => {
    return this.config.generateLockTx(...args);
  };

  public finalizeTransaction: BitcoinRunesNetworkConfig['finalizeTransaction'] = (...args) => {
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
