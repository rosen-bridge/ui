import { useMemo } from 'react';

import type { HealthParamInfo } from '@rosen-ui/types';

import {
  Alert,
  type AlertProps,
  Button,
  Card,
  CardAction,
  CardBody,
  CardHeader,
  CardTitle,
  Icon,
  type IconProps,
  Skeleton,
  Stack,
  Text,
  Tooltip,
} from '@/components';
import type { Color } from '@/types';

export type HealthParamCardProps = {
  checking?: boolean;
  handleCheckNow?: () => void;
  loading?: boolean;
  value?: HealthParamInfo;
};
/**
 * render a health param card to be used in health page
 */
export const HealthParamCard = ({
  checking,
  handleCheckNow,
  loading,
  value,
}: HealthParamCardProps) => {
  const color = useMemo<Color>(() => {
    switch (value?.status) {
      case 'Healthy':
        return 'success';
      case 'Unstable':
        return 'warning';
      default:
        return 'error';
    }
  }, [value?.status]);

  const colors = useMemo(() => {
    if (value?.lastCheck) {
      return {
        cardBackground: `${color}-light` as Color,
        cardColor: `${color}-dark` as Color,
        button: color as Color,
        alertBackground: `${color}.main`,
        alert: `${color}.light`,
      };
    } else {
      return {
        cardBackground: 'neutral-light' as Color,
        cardColor: 'inherit' as Color,
        button: 'inherit' as Color,
        alertBackground: 'inherit',
        alert: 'inherit',
      };
    }
  }, [color, value?.lastCheck]);

  const icon = useMemo<IconProps['name']>(() => {
    if (!value?.lastCheck) return 'ShieldQuestion';
    if (value?.status === 'Healthy') return 'ShieldCheck';
    return 'ShieldExclamation';
  }, [value?.lastCheck, value?.status]);

  const formattedLastCheck = useMemo(() => {
    if (!value?.lastCheck) return;
    return new Intl.DateTimeFormat('en-US', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date(value.lastCheck));
  }, [value?.lastCheck]);

  return (
    <Skeleton disabled={!loading} height={180} variant="inherit">
      <Card
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
        }}
        backgroundColor={colors.cardBackground as Color}
      >
        <CardHeader>
          <Icon color={colors.cardColor as Color} name={icon} />
          <CardTitle variant="heading2" transform="uppercase" color={colors.cardColor as Color}>
            {value?.lastCheck ? value?.status : 'Unknown'}
          </CardTitle>
          {value?.lastTrialErrorTime && (
            <CardAction>
              <Tooltip title={value.lastTrialErrorMessage}>
                <Icon color="warning" name="ExclamationTriangle" />
              </Tooltip>
            </CardAction>
          )}
        </CardHeader>
        <CardBody
          style={{
            height: '100%',
            display: 'flex',
            flexFlow: 'column',
            flex: '1 1 0%',
          }}
        >
          <Text variant="heading3">{value?.title}</Text>
          <Text color="text-secondary">{value?.description}</Text>
          {value?.details && (
            <Alert
              variant="filled"
              severity={color as AlertProps['severity']}
              style={{
                marginTop: '16px',
                marginBottom: '16px',
                wordBreak: 'normal',
                overflowWrap: 'break-word',
              }}
            >
              {value.details}
            </Alert>
          )}
          <Stack align="center" direction="row" justify="between" style={{ marginTop: 'auto' }}>
            <Text variant="body3" color="text-secondary">
              Last check: {formattedLastCheck}
            </Text>
            {/* Note that "Check now" feature only works with a real watcher instance and its functionality cannot be mocked now */}
            <Button
              loading={checking}
              size="small"
              variant="text"
              color={colors.button}
              style={{ flexShrink: 0 }}
              onClick={handleCheckNow}
            >
              {checking ? 'Checking' : 'Check now'}
            </Button>
          </Stack>
        </CardBody>
      </Card>
    </Skeleton>
  );
};
