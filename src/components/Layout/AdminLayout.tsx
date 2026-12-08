import React, { createContext, use, useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Stack, Typography } from '@mui/material';
import { apiCaller, useApi } from '../../api';
import { AdminMenu, adminMenuPages } from '../AdminMenu/AdminMenu';
import { HeaderSlot } from '../Header/HeaderSlot';
import { ErrorState } from '../ErrorState';
import { LoadingState } from '../LoadingState';
import { CurrentUser, useCtxUser } from '../../contexts/user.context';
import { localStorage } from '../../services/localStorage';

const AdminBadgeCountsRefetchContext = createContext<() => void>(() => undefined);

function getUserRole(user: CurrentUser | null): 'admin' | 'scrutator' | undefined {
  const stored = localStorage.adminViewHandler.get();
  const role = stored || user?.role;
  if (role === 'admin' || role === 'scrutator') {
    return role;
  }
  return undefined;
}

export function useAdminBadgeCountsRefetch() {
  return use(AdminBadgeCountsRefetchContext);
}

export function AdminLayout() {
  const { user } = useCtxUser();
  const { pathname } = useLocation();
  const badgeCountsInfo = useApi(() => apiCaller.get('adminBadgeCounts'), {});
  const [badgeCountsPathname, setBadgeCountsPathname] = useState(pathname);

  if (pathname !== badgeCountsPathname) {
    setBadgeCountsPathname(pathname);
    badgeCountsInfo.refetch();
  }

  const userRole = getUserRole(user);
  if (userRole !== 'admin' && userRole !== 'scrutator') {
    return <></>;
  }

  if (badgeCountsInfo.status === 'loading') {
    return <LoadingState />;
  }
  if (badgeCountsInfo.status === 'error') {
    return <ErrorState route="adminBadgeCounts" errorCode={badgeCountsInfo.statusCode} />;
  }

  const currentHeader = adminMenuPages.find((page) => page.pathname === pathname)?.header;

  return (
    <AdminBadgeCountsRefetchContext value={badgeCountsInfo.refetch}>
      {currentHeader && (
        <HeaderSlot>
          <Stack>
            <Typography variant="h3">{currentHeader.title}</Typography>
            <Typography>{currentHeader.subtitle}</Typography>
          </Stack>
        </HeaderSlot>
      )}
      <Stack direction="row" sx={{ flex: 1, minWidth: 0 }}>
        <AdminMenu
          unreadProblemReportsCount={badgeCountsInfo.data.unreadProblemReportsCount}
          toBeConfirmedDocumentsCount={badgeCountsInfo.data.toBeConfirmedDocumentsCount}
        />
        <Outlet />
      </Stack>
    </AdminBadgeCountsRefetchContext>
  );
}
