'use client';

import { type ChangeEvent, type SyntheticEvent, useCallback, useEffect } from 'react';

import type { RosenChainToken } from '@rosen-bridge/tokens';
import {
  Alert,
  Autocomplete,
  CircularProgress,
  Icon,
  IconButton,
  InputAdornment,
  MenuItemMui,
  Network,
  Stack,
  type StackProps,
  TextField,
  useResponsive,
} from '@rosen-bridge/ui-kit';
import { NETWORKS } from '@rosen-ui/constants';

import {
  useBalance,
  useBridgeForm,
  useMaxTransfer,
  useNetwork,
  useTransactionFormData,
  useWallet,
} from '@/hooks';

import { UseAllAmount } from './UseAllAmount';

/**
 * renders the bridge main form
 */
export const BridgeForm = () => {
  const {
    reset,
    setValue,
    resetField,
    sourceField,
    targetField,
    tokenField,
    amountField,
    addressField,
    isAddressValidating,
    handleAddressChange,
    isAmountValidating,
    handleAmountChange,
    formState: { errors },
  } = useBridgeForm();

  const { tokenValue } = useTransactionFormData();

  const { sources, availableSources, availableTargets, availableTokens } = useNetwork();

  const { isLoading, raw: balanceRaw, amount: balanceAmount } = useBalance();

  const { error, isLoading: isMaxLoading, raw, load } = useMaxTransfer();

  const { selected: selectedWallet } = useWallet();

  const stackDirection = useResponsive<StackProps['direction']>({
    mobile: 'column',
    tablet: 'row',
  });

  const renderSelectedNetwork = (value: unknown) => {
    const network = sources.find((network) => network.name === value);
    return <Network value={network?.name} slots={{ logo: { size: 'medium' } }} />;
  };

  const handleTokenChange = useCallback(
    (_e: SyntheticEvent, value: RosenChainToken | null, reason: string) => {
      if (reason === 'clear') return;
      const currentToken = value || undefined;
      setValue('token', currentToken, {
        shouldDirty: true,
        shouldTouch: true,
      });
      setValue('amount', '');
      resetField('amount');
    },
    [setValue, resetField],
  );

  const handleSourceChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (e.target.value !== sourceField.value) {
        reset({
          target: null,
          token: null,
          amount: '',
          walletAddress: '',
          source: e.target.value,
        });
      }
    },
    [reset, sourceField],
  );

  const handleTargetChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (e.target.value !== targetField.value) {
        reset({
          source: sourceField.value,
          target: e.target.value,
          token: null,
          amount: '',
          walletAddress: '',
        });
      }
    },
    [reset, sourceField, targetField],
  );

  const handleSelectMax = useCallback(() => {
    handleAmountChange(raw, true);
  }, [raw, handleAmountChange]);

  const isAddressValid = !!addressField.value && !errors.walletAddress;

  // biome-ignore lint/correctness/useExhaustiveDependencies: revalidate the amount only when the address becomes valid
  useEffect(() => {
    if (isAddressValid && amountField.value) handleAmountChange(amountField.value, true);
  }, [isAddressValid]);

  return (
    <>
      <Stack direction={stackDirection} spacing={2}>
        <TextField
          disabled={!availableSources.length}
          id="source"
          select
          label="Source"
          inputProps={{ 'aria-label': 'source input' }}
          InputProps={{ disableUnderline: true }}
          variant="filled"
          {...sourceField}
          SelectProps={{
            renderValue: renderSelectedNetwork,
          }}
          onChange={handleSourceChange}
        >
          {availableSources.map((network) => (
            <MenuItemMui key={network.name} value={network.name}>
              <Network value={network.name} slots={{ logo: { size: 'medium' } }} />
            </MenuItemMui>
          ))}
        </TextField>
        <TextField
          id="target"
          select
          label="Target"
          disabled={!sourceField.value}
          inputProps={{ 'aria-label': 'target input' }}
          InputProps={{ disableUnderline: true }}
          variant="filled"
          {...targetField}
          // CAUTION: THIS LOGICAL OR PREVENTS TO MAKE AN ERROR DURING RUNTIME.
          value={targetField.value ?? ''}
          SelectProps={{
            renderValue: renderSelectedNetwork,
          }}
          onChange={handleTargetChange}
        >
          {availableTargets.map((network) => (
            <MenuItemMui key={network.name} value={network.name}>
              <Network value={network.name} slots={{ logo: { size: 'medium' } }} />
            </MenuItemMui>
          ))}
        </TextField>
      </Stack>
      <TextField
        label="Target Address"
        InputProps={{
          disableUnderline: true,
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                disabled={!targetField.value}
                onClick={async () => {
                  try {
                    handleAddressChange(await navigator.clipboard.readText(), true);
                  } catch (err) {
                    console.error('Failed to read clipboard: ', err);
                  }
                }}
              >
                {isAddressValidating ? (
                  <CircularProgress color="inherit" size={24} />
                ) : (
                  <Icon color="text-disabled" name="ClipboardNotes" />
                )}
              </IconButton>
            </InputAdornment>
          ),
        }}
        variant="filled"
        error={!isAddressValidating && !!errors.walletAddress?.message}
        helperText={!isAddressValidating && errors.walletAddress?.message?.toString()}
        disabled={!targetField.value}
        autoComplete="off"
        {...addressField}
        value={addressField.value ?? ''}
        onChange={(e) =>
          handleAddressChange(
            e.target.value,
            (e.nativeEvent as InputEvent).inputType === 'insertFromPaste',
          )
        }
      />
      {targetField.value === NETWORKS.bitcoin.key && (
        <Alert severity="warning">
          Only Native SegWit (P2WPKH or P2WSH) addresses are supported.
        </Alert>
      )}
      <Autocomplete
        aria-label="token input"
        disabled={!availableTokens.length}
        id="token"
        clearIcon={false}
        disablePortal
        options={availableTokens}
        value={tokenField.value}
        getOptionLabel={(option) => option.name || ''}
        isOptionEqualToValue={(option, value) => {
          return (option as RosenChainToken)?.tokenId === (value as RosenChainToken)?.tokenId;
        }}
        renderInput={(params) => <TextField {...params} label="Token" name={tokenField.name} />}
        onChange={handleTokenChange}
      />
      <TextField
        id="amount"
        size="medium"
        label="Amount"
        placeholder="0.0"
        error={!isAmountValidating && !!errors.amount?.message}
        helperText={!isAmountValidating && errors.amount?.message?.toString()}
        InputProps={{
          disableUnderline: true,
          endAdornment: tokenField.value && selectedWallet && balanceAmount >= 0n && (
            <UseAllAmount
              disabled={!addressField.value || !!errors?.walletAddress}
              error={!!error}
              loading={isLoading || isMaxLoading || isAmountValidating}
              value={balanceRaw}
              unit={(tokenValue as RosenChainToken)?.name}
              onClick={handleSelectMax}
              onRetry={load}
            />
          ),
        }}
        inputProps={{
          'style': { fontSize: '2rem' },
          'aria-label': 'amount input',
        }}
        variant="filled"
        {...amountField}
        value={amountField.value ?? ''}
        onChange={(e) =>
          handleAmountChange(
            e.target.value,
            (e.nativeEvent as InputEvent).inputType === 'insertFromPaste',
          )
        }
        disabled={!tokenField.value}
        autoComplete="off"
      />
    </>
  );
};
