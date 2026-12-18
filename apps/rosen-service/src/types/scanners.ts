import type {
  BitcoinEsploraScanner,
  BitcoinRpcScanner,
  DogeRpcScanner,
} from '@rosen-bridge/bitcoin-scanner';
import type {
  CardanoBlockFrostScanner,
  CardanoKoiosScanner,
  CardanoOgmiosScanner,
} from '@rosen-bridge/cardano-scanner';
import type { DecredDcrdataScanner, DecredRpcScanner } from '@rosen-bridge/decred-scanner';
import type { ErgoScanner } from '@rosen-bridge/ergo-scanner';
import type { EvmRpcScanner } from '@rosen-bridge/evm-scanner';
import type { FiroElectrumXScanner, FiroRpcScanner } from '@rosen-bridge/firo-scanner';
import type { HandshakeRpcScanner } from '@rosen-bridge/handshake-scanner';

export type ChainScannersType =
  | ErgoScanner
  | CardanoKoiosScanner
  | BitcoinRpcScanner
  | DogeRpcScanner
  | EvmRpcScanner
  | CardanoBlockFrostScanner
  | CardanoOgmiosScanner
  | BitcoinEsploraScanner
  | FiroElectrumXScanner
  | FiroRpcScanner
  | HandshakeRpcScanner
  | DecredRpcScanner
  | DecredDcrdataScanner;
