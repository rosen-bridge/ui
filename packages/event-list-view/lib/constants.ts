import { EventListViewStatus } from './types';

export const EVENT_LIST_VIEW_STATUSES = Object.values(EventListViewStatus);

export const EVENT_LIST_VIEW_STATUS_LABELS: Record<EventListViewStatus, string> = {
  [EventListViewStatus.created]: 'Created',
  [EventListViewStatus.triggered]: 'Triggered',
  [EventListViewStatus.paymentPending]: 'Payment Pending',
  [EventListViewStatus.paymentApproved]: 'Payment Approved',
  [EventListViewStatus.paymentSigning]: 'Signing Payment',
  [EventListViewStatus.paymentSigned]: 'Payment Signed',
  [EventListViewStatus.paymentSent]: 'Payment Sent',
  [EventListViewStatus.paid]: 'Paid',
  [EventListViewStatus.paymentAborted]: 'Payment Aborted',
  [EventListViewStatus.paymentStalled]: 'Payment Stalled',
  [EventListViewStatus.rewardPending]: 'Reward Pending',
  [EventListViewStatus.rewardApproved]: 'Reward Approved',
  [EventListViewStatus.rewardSigning]: 'Signing Reward',
  [EventListViewStatus.rewardSigned]: 'Reward Signed',
  [EventListViewStatus.rewardSent]: 'Reward Sent',
  [EventListViewStatus.rewarded]: 'Rewarded',
  [EventListViewStatus.rewardAborted]: 'Reward Aborted',
  [EventListViewStatus.rewardStalled]: 'Reward Stalled',
  [EventListViewStatus.completed]: 'Completed',
  [EventListViewStatus.fraud]: 'Fraud',
  [EventListViewStatus.rejected]: 'Rejected',
  [EventListViewStatus.reachedLimit]: 'Reached Limit',
  [EventListViewStatus.timeout]: 'Timeout',
  [EventListViewStatus.unknown]: 'Unknown',
};
