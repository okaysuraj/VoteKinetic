import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { FormSection, Notice } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { ScopePicker } from '../../components/ScopePicker';

export function AddCandidateScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const client = useQueryClient();
  const editing = params?.candidate as { id: string; name: string; bio?: string; imageUrl?: string } | undefined;

  const [id, setId] = useState(params?.electionId);
  const [name, setName] = useState(editing?.name || '');
  const [party, setParty] = useState('');
  const [position, setPosition] = useState('');
  const [bio, setBio] = useState(editing?.bio || '');
  const [imageUrl, setImageUrl] = useState(editing?.imageUrl || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const save = async () => {
    if (!user || !id || !name.trim() || saving) return;
    setSaving(true);
    setError('');
    const formattedBio = [
      party.trim() && '[' + party.trim() + ']',
      position.trim() && '(' + position.trim() + ')',
      bio.trim(),
    ]
      .filter(Boolean)
      .join(' ');
    try {
      if (editing?.id) {
        await electionApi.updateCandidate(user, id, editing.id, {
          name: name.trim(),
          bio: formattedBio,
          imageUrl: imageUrl.trim() || undefined,
        });
      } else {
        await electionApi.addCandidate(user, id, {
          name: name.trim(),
          bio: formattedBio,
          imageUrl: imageUrl.trim() || undefined,
        });
      }
      await client.invalidateQueries({ queryKey: ['election', id] });
      goBack(navigation);
    } catch (err: any) {
      setError(err.message || `Couldn’t ${editing ? 'update' : 'add'} this candidate.`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen
      title="Meet the next candidate."
      subtitle={editing ? `Editing ${editing.name}` : 'Help voters get to know who’s on the ballot.'}
      onBack={() => goBack(navigation)}
      footer={
        id && (
          <Button size="lg" loading={saving} disabled={!name.trim()} onPress={() => void save()}>
            {editing ? 'Save candidate' : 'Add candidate'}
          </Button>
        )
      }
    >
      {!id ? (
        <ScopePicker kind="election" onSelect={setId} />
      ) : (
        <>
          <FormSection title="On the ballot">
            <TextField label="Full name" value={name} onChangeText={setName} placeholder="Candidate’s name" />
            {!editing && (
              <>
                <TextField
                  label="Affiliation (optional)"
                  value={party}
                  onChangeText={setParty}
                  placeholder="Group or party"
                />
                <TextField
                  label="Position (optional)"
                  value={position}
                  onChangeText={setPosition}
                  placeholder="Role or office"
                />
              </>
            )}
          </FormSection>
          <FormSection title="A little more">
            <TextField
              label="Biography"
              value={bio}
              onChangeText={setBio}
              multiline
              placeholder="What should voters know?"
              style={{ minHeight: 120, textAlignVertical: 'top' }}
            />
            <TextField
              label="Photo URL (optional)"
              value={imageUrl}
              onChangeText={setImageUrl}
              autoCapitalize="none"
              keyboardType="url"
              placeholder="https://…"
            />
          </FormSection>
          {!!error && <Notice tone="error">{error}</Notice>}
        </>
      )}
    </Screen>
  );
}
