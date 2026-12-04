import { goBack } from '../../navigation/helpers';
import { useEffect } from 'react';
import { Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { notificationApi } from '../../api/notifications';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { DataState, Notice } from '../../components/ui/Details';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button } from '../../components/ui/Button';
import { formatDate, humanize } from '../../utils/format';
import { TYPE } from '../../theme';

export function NotificationDetailsScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const client = useQueryClient();
  const id = params?.notificationId;
  const query = useQuery({ queryKey: ['notification-detail', id, user?.uid], queryFn: () => notificationApi.getById(user!, id), enabled: !!user && !!id });
  const item = query.data?.notification;
  useEffect(() => { if (item && !item.isRead && user) void notificationApi.markRead(user, item.id).then(() => client.invalidateQueries({ queryKey: ['notifications'] })).catch(() => {}); }, [item, user, client]);
  const security = item?.type.toLowerCase() === 'security';
  return <Screen title={item?.title || 'Notification'} subtitle={item ? formatDate(item.createdAt) : undefined} onBack={() => goBack(navigation)}>
    {!id ? <Notice tone="warning">No notification was selected. Return to your inbox and open a message.</Notice> :
      <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
        {item && <><StatusBadge status={security ? 'pending' : 'neutral'} label={humanize(item.type)} showDot={false} />
          <Card><Text selectable style={TYPE.body}>{item.content}</Text></Card>
          <Button onPress={() => navigation.navigate(security ? 'SecuritySessionManagement' : item.type.toLowerCase() === 'ballot' ? 'ElectionsList' : 'NotificationsInbox')}>
            {security ? 'Review account security' : item.type.toLowerCase() === 'ballot' ? 'View elections' : 'Back to inbox'}</Button></>}
      </DataState>}
  </Screen>;
}
