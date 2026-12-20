import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { fetchCreatorClips, InboxClip } from '../../services/tiktokSource';
import { TripItem, useTripStore } from '../../store/useTripStore';

const INITIAL_INBOX: InboxClip[] = [
  {
    id: 'inbox-1',
    name: 'Alamere Falls Trail',
    category: 'hike',
    note: 'Tidefall hike in Point Reyes',
    sender: 'Maya',
    timestamp: '2h ago',
    message: 'Check out this coastal waterfall trail for next weekend!',
    source: 'map',
    embedUrl: '',
  },
  {
    id: 'inbox-2',
    name: 'Lands End Lookout',
    category: 'hike',
    note: 'Golden Gate views & coastal ruins',
    sender: 'Liam',
    timestamp: '1d ago',
    message: 'Easy SF loop with great sunset spots.',
    source: 'map',
    embedUrl: '',
  },
];

export default function InboxScreen() {
  const [messages, setMessages] = useState<InboxClip[]>(INITIAL_INBOX);
  const [activeClip, setActiveClip] = useState<InboxClip | null>(null);
  const { addSpot, savedSpots } = useTripStore();

  useEffect(() => {
    let active = true;
    fetchCreatorClips().then((clips) => {
      if (!active) return;
      setMessages((prev) => {
        const existingIds = new Set(prev.map((m) => m.id));
        return [...clips.filter((c) => !existingIds.has(c.id)), ...prev];
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSaveToTrip = (item: InboxClip) => {
    const alreadySaved = savedSpots.some((s) => s.id === item.id);
    if (!alreadySaved) {
      const tripItem: TripItem = {
        id: item.id,
        name: item.name,
        category: item.category,
        note: item.note,
        source: item.source,
        embedUrl: item.embedUrl || undefined,
        thumbnailUrl: item.thumbnailUrl,
      };
      addSpot(tripItem);
    }
    setMessages((prev) => prev.filter((m) => m.id !== item.id));
  };

  const handleDismiss = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inbox</Text>
      <Text style={styles.subtitle}>Shared spots, TikToks, and Reels ready to triage.</Text>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>All caught up!</Text>
            <Text style={styles.emptySub}>New shared trail links and clips will appear here.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.senderText}>
                {item.sender} • {item.source.toUpperCase()}
              </Text>
              <Text style={styles.timeText}>{item.timestamp}</Text>
            </View>
            <Text style={styles.spotName}>{item.name}</Text>
            <Text style={styles.messageText}>"{item.message}"</Text>

            <View style={styles.actions}>
              {Boolean(item.embedUrl) && (
                <TouchableOpacity
                  style={styles.watchBtn}
                  onPress={() => setActiveClip(item)}
                >
                  <Text style={styles.watchText}>Watch Clip</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={styles.dismissBtn}
                onPress={() => handleDismiss(item.id)}
              >
                <Text style={styles.dismissText}>Dismiss</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveBtn}
                onPress={() => handleSaveToTrip(item)}
              >
                <Text style={styles.saveText}>+ Save to Trip</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Modal
        visible={Boolean(activeClip)}
        animationType="slide"
        onRequestClose={() => setActiveClip(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle} numberOfLines={1}>
              {activeClip?.name ?? 'Clip Preview'}
            </Text>
            <TouchableOpacity onPress={() => setActiveClip(null)}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
          {activeClip?.embedUrl ? (
            <WebView
              source={{ uri: activeClip.embedUrl }}
              javaScriptEnabled
              domStorageEnabled
              startInLoadingState
              renderLoading={() => (
                <ActivityIndicator style={styles.loader} size="large" color="#2E7D32" />
              )}
            />
          ) : null}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2E7D32' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4, marginBottom: 16 },
  list: { gap: 12, paddingBottom: 24 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  senderText: { fontSize: 11, fontWeight: '700', color: '#2E7D32' },
  timeText: { fontSize: 11, color: '#999' },
  spotName: { fontSize: 17, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  messageText: { fontSize: 13, color: '#555', fontStyle: 'italic', marginBottom: 12 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 8 },
  watchBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: '#E8F5E9' },
  watchText: { fontSize: 13, fontWeight: '600', color: '#2E7D32' },
  dismissBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: '#f0f0f0' },
  dismissText: { fontSize: 13, fontWeight: '600', color: '#666' },
  saveBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: '#2E7D32' },
  saveText: { fontSize: 13, fontWeight: '600', color: '#fff' },
  emptyState: { alignItems: 'center', marginTop: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  emptySub: { fontSize: 13, color: '#777', marginTop: 6 },
  modalContainer: { flex: 1, backgroundColor: '#000', paddingTop: 52 },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#111',
  },
  modalTitle: { color: '#fff', fontSize: 16, fontWeight: '700', flex: 1, marginRight: 12 },
  closeText: { color: '#81C784', fontSize: 15, fontWeight: '700' },
  loader: { flex: 1 },
});