import type { ReactNode } from 'react';

import { Toast } from '@base-ui/react/toast';

import { Alert, type AlertProps, CopyButton } from '@/components';

import './ToastProvider.css';

export type ToastProviderProps = {
  children?: ReactNode;
};

export const ToastProvider = ({ children }: ToastProviderProps) => {
  return (
    <Toast.Provider limit={3}>
      {children}
      <Toast.Portal>
        <Toast.Viewport className="RosenToast-viewport">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
};

const ToastList = () => {
  const { toasts, close } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root
      swipeDirection={['right', 'left']}
      key={toast.id}
      toast={toast}
      className="RosenToast"
    >
      <Toast.Content
        render={() => {
          return (
            <Alert
              dismissible={toast.data?.dismissible}
              variant="standard"
              severity={toast.type as AlertProps['severity']}
              action={
                toast.data?.more && (
                  <CopyButton
                    value={() => toast.data?.more?.()}
                    color="inherit"
                    size="small"
                    style={{ paddingTop: '5px', paddingBottom: '5px' }}
                  />
                )
              }
              onClose={() => close(toast.id)}
            >
              {toast.description}
            </Alert>
          );
        }}
        className="RosenToast-content"
      />
    </Toast.Root>
  ));
};
