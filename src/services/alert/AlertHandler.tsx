import React, { createContext, ReactElement, ReactNode, useState } from 'react';
import { Alert, AlertColor, Snackbar } from '@mui/material';

type AlertVariant = 'success' | 'alert' | 'info';

type AlertType = {
  variant: AlertVariant;
  text: string;
  autoHide: boolean;
};

type AlertHandlerType = { displayAlert: (alert: AlertType) => void };

const AUTO_HIDE_DURATION = 3 * 1000;

const SEVERITIES: Record<AlertVariant, AlertColor> = {
  success: 'success',
  alert: 'error',
  info: 'info',
};

export const AlertHandlerContext = createContext<AlertHandlerType>({
  displayAlert: () => null,
});

export function AlertHandlerContextProvider({ children }: { children: ReactNode }): ReactElement {
  const [alert, setAlert] = useState<AlertType | undefined>(undefined);

  function closeAlert() {
    setAlert(undefined);
  }

  return (
    <AlertHandlerContext value={{ displayAlert: setAlert }}>
      {!!alert && (
        <Snackbar open onClose={closeAlert} autoHideDuration={alert.autoHide ? AUTO_HIDE_DURATION : undefined}>
          <Alert
            variant="filled"
            severity={SEVERITIES[alert.variant]}
            onClose={alert.autoHide ? undefined : closeAlert}
            sx={{ maxWidth: 400, bgcolor: `${SEVERITIES[alert.variant]}.main`, typography: 'body1' }}
          >
            {alert.text}
          </Alert>
        </Snackbar>
      )}
      {children}
    </AlertHandlerContext>
  );
}
