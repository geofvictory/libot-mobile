import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TripItem, useTripStore } from '../../store/useTripStore';

interface InboxMessage extends TripItem {
  sender: string;
  timestamp: string;
  message: string;
}

const INITIAL_INBOX: InboxMessage[] = [
  {
    id: 'inbox-1',
    name: 'Alamere Falls Trail',
    category: 'hike',
    note: 'Tidefall hike in Point Reyes',
    sender: 'Maya',
    timestamp: '2h ago',
    message: 'Check out this coastal waterfall trail for next weekend!',
  },
  {
    id: 'inbox-2',
    name: 'Lands End Lookout',
    category: 'hike',
    note: 'Golden Gate views & coastal ruins',
    sender: 'Liam',
    timestamp: '1d ago',
    message: 'Easy SF loop with great sunset spots.',
  },
  {
    id: 'inbox-3',
    name: 'Wilder Ranch Coastline',
    category: 'bike',
    note: 'Bluff-top mountain biking in Santa Cruz',
    sender: 'Alex',
    timestamp: '3d ago',
    message: 'Super scenic singletrack right by the ocean.',
  },
];

export default function InboxScreen() {
  const [messages, setMessages] = useState<InboxMessage[]>(INITIAL_INBOX);
  const { addSpot, savedSpots } = useTripStore();

  const handleSaveToTrip = (item: InboxMessage) => {
    const alreadySaved = savedSpots.some((s) => s.id === item.id);
    if (!alreadySaved) {
      addSpot({
        id: item.id,
        name: item.name,
        category: item.category,
        note: item.note,
      });
    }
    setMessages((prev) => prev.filter((m) => m.id !== item.id));
  };

  const handleDismiss = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inbox</Text>
      <Text style={styles.subtitle}>Shared spots and trail suggestions from friends.</Text>

      {messages.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>All caught up!</Text>
          <Text style={styles.emptySub}>New shared trail links and invites will appear here.</Text>
        </View>
      ) : (
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.senderText}>{item.sender} shared a {item.category.toUpperCase()}</Text>
                <Text style={styles.timeText}>{item.timestamp}</Text>
              </View>
              <Text style={styles.spotName}>{item.name}</Text>
              <Text style={styles.messageText}>"{item.message}"</Text>

              <View style={styles.actions}>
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
      )}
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
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  dismissBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, backgroundColor: '#f0f0f0' },
  dismissText: { fontSize: 13, fontWeight: '600', color: '#666' },
  saveBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, backgroundColor: '#2E7D32' },
  saveText: { fontSize: 13, fontWeight: '600', color: '#fff' },
});