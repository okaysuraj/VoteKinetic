import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Platform, Share, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { useAuth } from '../../context/AuthContext';
import { tallyApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { ScopePicker } from '../../components/ScopePicker';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ChoiceRow, DetailRow, Notice } from '../../components/ui/Details';
import { serializeResults } from '../../utils/results';
import { formatDate } from '../../utils/format';
import { TYPE } from '../../theme';

export function ResultExportScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [id, setId] = useState(params?.electionId);
  const [format, setFormat] = useState<'JSON' | 'CSV'>('JSON');
  const [report, setReport] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const generate = async () => {
    setBusy(true); setError(''); setMessage('');
    try { const result = await tallyApi.exportResults(user!, id); setReport(result.export); }
    catch (err: any) { setError(err.message || 'Couldn’t generate this report.'); } finally { setBusy(false); }
  };
  const share = async () => {
    try {
      const text = serializeResults(report, format);
      if (Platform.OS === 'web') {
        const url = URL.createObjectURL(new Blob([text], { type: format === 'JSON' ? 'application/json' : 'text/csv;charset=utf-8' }));
        const link = document.createElement('a'); link.href = url; link.download = 'election-results.' + format.toLowerCase(); link.click(); URL.revokeObjectURL(url);
      } else await Share.share({ title: report.title || 'Election results', message: text });
    } catch { setError('Couldn’t share this report. You can copy it instead.'); }
  };
  return <Screen title="Keep a copy of the results." subtitle="Generate an election tally report." onBack={() => goBack(navigation)}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <>
      <ChoiceRow title="JSON report" description="The complete report, including election and tally details." selected={format === 'JSON'} onPress={() => setFormat('JSON')} />
      <ChoiceRow title="CSV table" description="Candidate names, vote counts, and percentages for a spreadsheet." selected={format === 'CSV'} onPress={() => setFormat('CSV')} />
      <Notice>The election must be closed, and your account must have permission to generate a tally report.</Notice>
      <Button size="lg" loading={busy} onPress={generate}>{report ? 'Refresh report' : 'Generate report'}</Button>
      {report && <Card title={report.title || 'Your report'}>
        <DetailRow label="Generated" value={formatDate(report.generatedAt)} /><DetailRow label="Valid votes" value={report.data?.validVotes} />
        <Button variant="secondary" onPress={() => void share()}>{Platform.OS === 'web' ? 'Download report' : 'Share report'}</Button>
        <Button variant="ghost" onPress={async () => { try { await Clipboard.setStringAsync(serializeResults(report, format)); setMessage('Report copied.'); } catch { setError('Couldn’t copy the report.'); } }}>Copy report</Button>
      </Card>}
      {!!message && <Notice tone="success">{message}</Notice>}{!!error && <Notice tone="error">{error}</Notice>}
    </>}
  </Screen>;
}
