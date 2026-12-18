import fs from 'node:fs';

import { DefaultLogger } from '@rosen-bridge/abstract-logger';
import { FailoverStrategy, NetworkConnectorManager } from '@rosen-bridge/abstract-scanner';
import {
  DecredDcrdataObservationExtractor,
  DecredRpcObservationExtractor,
} from '@rosen-bridge/decred-observation-extractor';
import {
  DecredDcrdataNetwork,
  DecredDcrdataScanner,
  type DecredDcrdataTransaction,
  DecredRpcNetwork,
  DecredRpcScanner,
  type DecredRpcTransaction,
} from '@rosen-bridge/decred-scanner';
import type { TokenMap } from '@rosen-bridge/extended-tokens';
import type { DataSource } from '@rosen-bridge/extended-typeorm';

import { configs } from '../configs';
import { DECRED_METHOD_DCRDATA, DECRED_METHOD_RPC } from '../constants';

const logger = DefaultLogger.getInstance().child(import.meta.url);

/**
 * Resolves an optional TLS CA certificate from either an inline PEM string or a file path.
 *
 * @param cert - Optional inline PEM contents or path to a certificate file
 * @returns PEM contents if configured, otherwise undefined
 */
const resolveRpcCert = (cert?: string): string | undefined => {
  if (!cert) return undefined;
  if (cert.includes('-----BEGIN')) return cert;
  return fs.readFileSync(cert, 'utf8');
};

/**
 * Creates and configures a Decred RPC network connector manager.
 *
 * @returns Configured Decred RPC network connector manager
 */
export const createDecredRpcNetworkConnectorManager = () => {
  const networkConnectorManager = new NetworkConnectorManager<DecredRpcTransaction>(
    new FailoverStrategy(),
    logger.child('decredRpcNetworkConnectorManager'),
  );
  configs.chains.decred.rpc.connections.forEach((rpc) => {
    if (rpc.url && rpc.timeout) {
      networkConnectorManager.addConnector(
        new DecredRpcNetwork(
          rpc.url,
          rpc.timeout * 1000,
          rpc.username && rpc.password
            ? {
                username: rpc.username,
                password: rpc.password,
              }
            : undefined,
          resolveRpcCert(rpc.cert),
          logger.child('decredRpcNetwork'),
        ),
      );
    }
  });
  return networkConnectorManager;
};

/**
 * Creates and configures a Decred dcrdata network connector manager.
 *
 * @returns Configured Decred dcrdata network connector manager
 */
export const createDecredDcrdataNetworkConnectorManager = () => {
  const networkConnectorManager = new NetworkConnectorManager<DecredDcrdataTransaction>(
    new FailoverStrategy(),
    logger.child('decredDcrdataNetworkConnectorManager'),
  );
  configs.chains.decred.dcrdata.connections.forEach((dcrdata) => {
    if (dcrdata.url && dcrdata.timeout) {
      networkConnectorManager.addConnector(
        new DecredDcrdataNetwork(
          dcrdata.url,
          dcrdata.timeout * 1000,
          logger.child('decredDcrdataNetwork'),
        ),
      );
    }
  });
  return networkConnectorManager;
};

/**
 * Initializes and configures a Decred RPC scanner instance with observation extractor.
 *
 * @param dataSource - TypeORM DataSource for DB connection
 * @param tokenMap - TokenMap instance
 * @returns Configured DecredRpcScanner instance
 */
const buildDecredRpcScannerWithExtractors = async (dataSource: DataSource, tokenMap: TokenMap) => {
  logger.info('Starting Decred rpc scanner initialization...');

  const decredScanner = new DecredRpcScanner({
    dataSource,
    initialHeight: configs.chains.decred.initialHeight || 1,
    network: createDecredRpcNetworkConnectorManager(),
    blockRetrieveGap: configs.chains.decred.blockRetrieveGap,
    blockCleanupConfig: { active: configs.chains.decred.blockCleanupActive === true },
    logger: logger.child('decredRpcScanner'),
  });
  try {
    logger.debug('Creating Decred RPC observation extractor...');
    const observationExtractor = new DecredRpcObservationExtractor(
      configs.contracts.decred.addresses.lock,
      dataSource,
      tokenMap,
      logger.child('decredRpcObservationExtractor'),
    );

    logger.debug('Registering observation extractor with scanner...');
    await decredScanner.registerExtractor(observationExtractor);
    logger.info('Decred RPC observation extractor registered successfully');
  } catch (error) {
    logger.error(
      `Failed to create or register Decred RPC observation extractor: ${error instanceof Error ? error.message : error}`,
    );
    if (error instanceof Error && error.stack) {
      logger.debug(error.stack);
    }
    throw error;
  }
  logger.info('Decred RPC scanner initialization completed successfully');
  return decredScanner;
};

/**
 * Initializes and configures a Decred dcrdata scanner instance with observation extractor.
 *
 * @param dataSource - TypeORM DataSource for DB connection
 * @param tokenMap - TokenMap instance
 * @returns Configured DecredDcrdataScanner instance
 */
const buildDecredDcrdataScannerWithExtractors = async (
  dataSource: DataSource,
  tokenMap: TokenMap,
) => {
  logger.info('Starting Decred dcrdata scanner initialization...');

  const decredScanner = new DecredDcrdataScanner({
    dataSource,
    initialHeight: configs.chains.decred.initialHeight || 1,
    network: createDecredDcrdataNetworkConnectorManager(),
    blockRetrieveGap: configs.chains.decred.blockRetrieveGap,
    blockCleanupConfig: { active: configs.chains.decred.blockCleanupActive === true },
    logger: logger.child('decredDcrdataScanner'),
  });
  try {
    logger.debug('Creating Decred dcrdata observation extractor...');
    const observationExtractor = new DecredDcrdataObservationExtractor(
      configs.contracts.decred.addresses.lock,
      dataSource,
      tokenMap,
      logger.child('decredDcrdataObservationExtractor'),
    );

    logger.debug('Registering observation extractor with scanner...');
    await decredScanner.registerExtractor(observationExtractor);
    logger.info('Decred dcrdata observation extractor registered successfully');
  } catch (error) {
    logger.error(
      `Failed to create or register Decred dcrdata observation extractor: ${error instanceof Error ? error.message : error}`,
    );
    if (error instanceof Error && error.stack) {
      logger.debug(error.stack);
    }
    throw error;
  }
  logger.info('Decred dcrdata scanner initialization completed successfully');
  return decredScanner;
};

/**
 * Creates a Decred scanner matching the configured connection method.
 *
 * @param dataSource - TypeORM DataSource for database connection
 * @param tokenMap - TokenMap instance
 * @returns Configured DecredRpcScanner or DecredDcrdataScanner instance
 */
export const getDecredScanner = async (
  dataSource: DataSource,
  tokenMap: TokenMap,
): Promise<DecredRpcScanner | DecredDcrdataScanner> => {
  switch (configs.chains.decred.method) {
    case DECRED_METHOD_RPC:
      return await buildDecredRpcScannerWithExtractors(dataSource, tokenMap);
    case DECRED_METHOD_DCRDATA:
      return await buildDecredDcrdataScannerWithExtractors(dataSource, tokenMap);
    default:
      throw new Error('Unsupported or missing Decred scanner method');
  }
};
