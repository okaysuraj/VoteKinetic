import { goBack } from '../../navigation/helpers';
import { RefreshControl, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, CheckCheck, Inbox } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, type NotificationItem } from '../../api/notifications';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { ListRow } from '../../components/ui/ListRow';
import { Button } from '../../components/ui/Button';
import { useState } from 'react';
import { EmptyState } from '../../components/ui/EmptyState';
import { Notice } from '../../components/ui/Details';
import { COLORS, TYPE } from '../../theme';

export function NotificationsInboxScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const client = useQueryClient();
  const [actionError, setActionError] = useState('');
  const query = useQuery({ queryKey: ['notifications', user?.uid], queryFn: () => notificationApi.list(user!), enabled: !!user });
  const invalidate = () => client.invalidateQueries({ queryKey: ['notifications'] });
  const markAll = useMutation({
    mutationFn: () => notificationApi.markAllRead(user!),
    onSuccess: () => { setActionError(''); invalidate(); },
    onError: () => setActionError('Couldn’t update notifications. Please try again.'),
  });
  const markOne = useMutation({ mutationFn: (id: string) => notificationApi.markRead(user!, id), onSuccess: invalidate });
  const items = query.data?.notifications || [];
  const unread = query.data?.unreadCount || 0;
  const open = (item: NotificationItem) => {
    if (!item.isRead) markOne.mutate(item.id);
    navigation.navigate('NotificationDetails', { notificationId: item.id });
  };
  return <Screen title="Notifications" subtitle={unread ? unread + ' unread update' + (unread === 1 ? '' : 's') : 'You’re up to date.'}
    onBack={() => goBack(navigation)} refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={COLORS.civicBlue} />}>
    {!!actionError && <Notice tone="error">{actionError}</Notice>}
    {unread > 0 && <Button variant="secondary" loading={markAll.isPending} iconLeft={<CheckCheck size={19} color={COLORS.civicBlue} />} onPress={() => markAll.mutate()}>Mark all as read</Button>}
    {query.isLoading ? <EmptyState loading title="Loading notifications…" /> : query.error ? <EmptyState title="Couldn’t load notifications" action="Try again" onAction={() => void query.refetch()} /> :
      !items.length ? <Card><EmptyState icon={<Inbox size={28} color={COLORS.civicBlue} />} title="Nothing new, for now." message="Election updates and account alerts will appear here." /></Card> :
      <Card>{items.map((item, index) => <ListRow key={item.id} title={item.title}
        subtitle={new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        icon={<Bell size={19} color={COLORS.civicBlue} />} trailing={!item.isRead ? <View accessibilityLabel="Unread" style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.civicBlue }} /> : undefined}
        onPress={() => open(item)} last={index === items.length - 1} />)}</Card>}
    <Text style={[TYPE.caption, { textAlign: 'center' }]}>Updates from your elections and your organization.</Text>
  </Screen>;
}
