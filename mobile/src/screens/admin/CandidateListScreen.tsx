import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { Pencil } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { electionApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { DataState, Notice } from '../../components/ui/Details';
import { EmptyState } from '../../components/ui/EmptyState';
import { ScopePicker } from '../../components/ScopePicker';
import { COLORS, TYPE } from '../../theme';

export function CandidateListScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const client = useQueryClient();
  const [id, setId] = useState(params?.electionId);
  const query = useElection(id);
  const [error, setError] = useState('');
  const [removing, setRemoving] = useState(false);

  const remove = async (candidateId: string) => {
    setRemoving(true);
    setError('');
    try {
      await electionApi.deleteCandidate(user!, id, candidateId);
      await client.invalidateQueries({ queryKey: ['election', id] });
    } catch (err: any) {
      setError(err.message || 'Couldn’t remove this candidate.');
    } finally {
      setRemoving(false);
    }
  };

  return (
    <Screen
      title="The people on your ballot."
      subtitle={query.election?.title || 'Choose an election to manage its candidates.'}
      onBack={() => goBack(navigation)}
    >
      {!id ? (
        <ScopePicker kind="election" onSelect={setId} />
      ) : (
        <DataState loading={query.loading} error={query.error} onRetry={() => void query.refresh()}>
          <Button size="lg" variant="civic" onPress={() => navigation.navigate('AddCandidate', { electionId: id })}>
            Add candidate
          </Button>
          {(query.election?.candidates || []).map(candidate => (
            <Card key={candidate.id} title={candidate.name}>
              {!!candidate.bio && <Text style={[TYPE.secondary, { marginBottom: 14 }]}>{candidate.bio}</Text>}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                <Button
                  variant="secondary"
                  size="sm"
                  iconLeft={<Pencil size={14} color={COLORS.ink} />}
                  onPress={() => navigation.navigate('AddCandidate', { electionId: id, candidate })}
                >
                  Edit candidate
                </Button>
                <ConfirmAction
                  variant="outline"
                  size="sm"
                  disabled={removing}
                  title="Remove this candidate?"
                  message={candidate.name + ' will be removed from the ballot.'}
                  confirmLabel="Remove candidate"
                  onConfirm={() => void remove(candidate.id)}
                >
                  Remove candidate
                </ConfirmAction>
              </View>
            </Card>
          ))}
          {!query.election?.candidates?.length && (
            <EmptyState title="Your ballot starts here." message="Add the candidates voters will choose from." />
          )}
          {!!query.election?.candidates?.length && (
            <Button
              variant="secondary"
              onPress={() => navigation.navigate('CandidateOrdering', { electionId: id })}
            >
              Arrange candidate order
            </Button>
          )}
          <Button variant="ghost" onPress={() => navigation.navigate('EditElection', { electionId: id })}>
            Edit election details
          </Button>
          {!!error && <Notice tone="error">{error}</Notice>}
        </DataState>
      )}
    </Screen>
  );
}
