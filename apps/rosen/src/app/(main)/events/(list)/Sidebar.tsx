import { useMemo, useRef } from 'react';

import useSWR from 'swr';

import {
  Button,
  Card,
  CardAction,
  CardBody,
  CardHeader,
  CardTitle,
  Center,
  Dialog,
  DialogAction,
  DialogBody,
  DialogCloseButton,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  EventDetails,
  type EventDetailsProps,
  Icon,
  Typography,
  useBreakpoint,
  useStickyBox,
} from '@rosen-bridge/ui-kit';
import { NETWORKS } from '@rosen-ui/constants';
import { fetcher } from '@rosen-ui/swr-helpers';
import { getAddressUrl, getTxURL } from '@rosen-ui/utils';

import type { ApiEventResponse, EventItem } from '@/types';

import { eventStatusParser } from '../eventStatusParser';

const Content = ({ value }: SidebarProps) => {
  const shouldLoad = useMemo(() => {
    return !!value && !!value.eventId && value.flows <= 1;
  }, [value]);

  const { data: events, isLoading } = useSWR<EventItem[]>(
    shouldLoad && `/v1/events/${value?.eventId}`,
    fetcher,
  );

  const data = events?.at(0);

  const eventData = useMemo(() => {
    const result: EventDetailsProps['value'] = {
      amount: data?.lockToken
        ? {
            amount: data.amount,
            decimals: data.lockToken.significantDecimal,
          }
        : undefined,
      bridgeFee: data?.lockToken
        ? {
            amount: data.bridgeFee,
            decimals: data.lockToken.significantDecimal,
          }
        : undefined,
      fromAddress: data?.fromAddress,
      fromAddressUrl: getAddressUrl(data?.fromChain, data?.fromAddress),
      fromChain: data?.fromChain,
      height: data?.height,
      id: data?.eventId,
      networkFee: data?.lockToken
        ? {
            amount: data.networkFee,
            decimals: data.lockToken.significantDecimal,
          }
        : undefined,
      price: data?.price,
      reports: data?.reports,
      sourceTxId: data?.sourceTxId,
      sourceTxIdUrl: getTxURL(data?.fromChain, data?.sourceTxId),
      status: eventStatusParser(data?.status),
      toAddress: data?.toAddress,
      toAddressUrl: getAddressUrl(data?.toChain, data?.toAddress),
      toChain: data?.toChain,
      timestamp: data?.timestamp ?? undefined,
      token: data?.originalToken?.id,
    };

    if (result.status !== 'FRAUD') {
      result.paymentTxId = data?.paymentTxId ?? undefined;
      result.paymentTxIdUrl = getTxURL(data?.toChain, result?.paymentTxId);
      result.spendTxId = data?.spendTxId ?? undefined;
      result.spendTxIdUrl = getTxURL(NETWORKS.ergo.key, result?.spendTxId);
    }

    return result;
  }, [data]);

  if (!value || value.flows > 1) {
    return (
      <Center style={{ minHeight: 'calc(100vh - 304px)', textAlign: 'center' }}>
        <Typography variant="body1" color="text-secondary">
          {value ? (
            <>
              This event has multiple flows. Click <b>See Details</b> for more information.
            </>
          ) : (
            <>Select an event to see its details.</>
          )}
        </Typography>
      </Center>
    );
  }

  return <EventDetails loading={isLoading} value={eventData} />;
};

const Drawer = ({ value, onClose }: SidebarProps) => {
  const previousValue = useRef(value);

  if (value) {
    previousValue.current = value;
  }

  const displayValue = value ?? previousValue.current;

  return (
    <Dialog
      open={!!value}
      unstick="laptop"
      onClose={onClose}
      onClosed={() => (previousValue.current = undefined)}
    >
      <DialogHeader>
        <DialogIcon name="Exchange" />
        <DialogTitle>Event</DialogTitle>
        {displayValue && (
          <DialogAction>
            <Button
              variant="text"
              size="small"
              target="_blank"
              href={`/events/${displayValue.eventId}`}
              startIcon={<Icon name="Eye" />}
              style={{ marginLeft: 'auto' }}
            >
              SEE DETAILS
            </Button>
          </DialogAction>
        )}
        <DialogCloseButton />
      </DialogHeader>
      <DialogBody>
        <Content value={displayValue} />
      </DialogBody>
    </Dialog>
  );
};

const Panel = ({ value }: SidebarProps) => {
  const stickyRef = useStickyBox({
    offsetTop: 16,
    offsetBottom: 16,
  });
  return (
    <Card
      ref={stickyRef}
      variant="separated"
      style={{
        width: '330px',
        marginLeft: '16px',
      }}
    >
      <CardHeader>
        <CardTitle>Event</CardTitle>
        {value && (
          <CardAction
            style={{
              height: 0,
              display: 'flex',
              alignItems: 'center',
              marginRight: '-1rem',
            }}
          >
            <Button
              variant="text"
              size="small"
              target="_blank"
              href={`/events/${value.eventId}`}
              endIcon={<Icon name="AngleRight" />}
            >
              SEE DETAILS
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardBody>
        <Content value={value} />
      </CardBody>
    </Card>
  );
};

export type SidebarProps = {
  value?: ApiEventResponse['items'][number];
  onClose?: () => void;
};

export const Sidebar = (props: SidebarProps) => {
  const drawer = useBreakpoint('laptop-down');
  if (drawer) {
    return <Drawer {...props} />;
  } else {
    return <Panel {...props} />;
  }
};
