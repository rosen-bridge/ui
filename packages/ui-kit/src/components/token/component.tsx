import { useEffect, useMemo, useRef, useState } from 'react';

import {
  Avatar,
  type AvatarProps,
  Icon,
  IconButton,
  Image,
  type ImageProps,
  Typography,
  type TypographyProps,
} from '@/components';
import { useConfig } from '@/hooks';
import type { ElementBaseProps, OverridableType } from '@/types';

import './styles.css';

export interface TokenOverrides {}

export type TokenMeta = {
  label: string;
  logo?: string;
};

export type TokenOwnProps = {
  /** Fallback when token is not found */
  fallback?: TokenMeta;

  /** If provided, renders an external link that opens in a new tab */
  href?: string;

  label?: string;

  /**
   * If true, the token is in loading state and shows a skeleton placeholder.
   */
  loading?: boolean;

  logo?: string;

  resolver?: (value: NonNullable<TokenProps['value']>) => Promise<TokenMeta | undefined>;

  slots?: {
    fallback?: AvatarProps;
    label?: TypographyProps;
    logo?: ImageProps;
  };

  /**
   * The name of the token to display.
   */
  value?: string & {};

  /**
   * Visual variant.
   */
  variant?: 'both' | 'logo' | 'label' | 'reverse';
};

export type TokenBaseProps = ElementBaseProps<'div', TokenOwnProps>;

export type TokenProps = OverridableType<TokenBaseProps, TokenOverrides, 'value'>;

const DEFAULT_TOKEN: TokenMeta = {
  label: 'Unsupported token',
  logo: '',
};

const definedOnly = <T extends object>(value?: T): Partial<T> | undefined =>
  value &&
  (Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined)) as Partial<T>);

/**
 * Displays a token with an avatar and its name.
 */
export const Token = (props: TokenProps) => {
  const {
    fallback,
    href,
    label,
    loading,
    logo,
    resolver,
    slots,
    value = '',
    variant = 'both',
    ...rest
  } = useConfig('Token', props);

  const showLabel = variant !== 'logo';
  const showLogo = variant !== 'label';

  const [imageStatus, setImageStatus] = useState<{
    src?: string;
    state?: 'loaded' | 'error';
  }>({});

  const [isVisible, setIsVisible] = useState(false);

  const ref = useRef<HTMLDivElement | null>(null);

  const [meta, setMeta] = useState<TokenMeta>();

  const [resolving, setResolving] = useState(false);

  useEffect(() => {
    setMeta(undefined);

    if (!resolver || !value) {
      setResolving(false);
      return;
    }

    let active = true;

    setResolving(true);

    Promise.resolve(resolver(value))
      .then((result) => {
        if (active) setMeta(result ?? undefined);
      })
      .catch(() => {
        if (active) setMeta(undefined);
      })
      .finally(() => {
        if (active) setResolving(false);
      });

    return () => {
      active = false;
    };
  }, [resolver, value]);

  const resolved = useMemo(
    () => Object.assign({}, DEFAULT_TOKEN, definedOnly(fallback), definedOnly(meta)),
    [fallback, meta],
  );

  const displayLabel = label || resolved.label;

  const displayLogo = logo || resolved.logo;

  const isLoaded = imageStatus.src === displayLogo && imageStatus.state === 'loaded';
  const hasError = imageStatus.src === displayLogo && imageStatus.state === 'error';

  const isImageLoading = showLogo && !!displayLogo && !isLoaded && !hasError;

  const isLoading = loading || resolving || isImageLoading;

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setIsVisible(true);

        observer.disconnect();
      },
      { threshold: 0.1 },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div data-variant={variant} {...rest} ref={ref}>
      {showLogo && !!displayLogo && isVisible && !resolving && !hasError && (
        <Image
          key={displayLogo}
          alt={`Token ${displayLabel}`}
          width={40}
          height={40}
          {...slots?.logo}
          src={displayLogo}
          style={{
            width: '2em',
            height: '2em',
            borderRadius: '50%',
            objectFit: 'cover',
            opacity: isLoading ? '0' : '1',
            position: isLoading ? 'absolute' : 'static',
            pointerEvents: isLoading ? 'none' : 'auto',
            background: 'rgb(245, 245, 245)',
            padding: '2px',
            ...slots?.logo?.style,
          }}
          onLoad={(event) => {
            setImageStatus({ src: displayLogo, state: 'loaded' });
            slots?.logo?.onLoad?.(event);
          }}
          onError={(event) => {
            setImageStatus({ src: displayLogo, state: 'error' });
            slots?.logo?.onError?.(event);
          }}
        />
      )}
      {showLogo && (!displayLogo || hasError || isLoading) && (
        <Avatar
          background="secondary-light"
          color="secondary"
          loading={isLoading}
          size="2em"
          style={{ fontSize: '1em' }}
          {...slots?.fallback}
        >
          {displayLabel?.at(0)?.toUpperCase()}
        </Avatar>
      )}
      {showLabel && (
        <Typography
          component="div"
          loading={loading || resolving}
          noWrap
          variant="inherit"
          style={{ minWidth: 0 }}
          {...slots?.label}
        >
          {displayLabel}
        </Typography>
      )}
      {!!href && (
        <IconButton target="_blank" size="small" href={href}>
          <Icon name="ExternalLinkAlt" size="small" />
        </IconButton>
      )}
    </div>
  );
};

Token.displayName = 'Token';
