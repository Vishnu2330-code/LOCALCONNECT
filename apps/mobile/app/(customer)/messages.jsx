import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Send, ShieldCheck } from 'lucide-react-native';
import colors from '../../src/theme/colors';

const sampleMessages = [
  { id: 'm1', text: 'Hello! I am on the way to your address at Kumaran Nagar.', isMe: false, time: '10:05 AM' },
  { id: 'm2', text: 'Great, see you soon. The main gate is open.', isMe: true, time: '10:06 AM' },
  { id: 'm3', text: 'I have arrived near the bus stand. Approaching house.', isMe: false, time: '10:14 AM' },
];

export default function CustomerMessagesScreen() {
  const [messages, setMessages] = useState(sampleMessages);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        text: inputText.trim(),
        isMe: true,
        time: 'Just now',
      },
    ]);
    setInputText('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>R</Text>
        </View>
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={styles.techName}>Ramesh Kumar (SparkWave)</Text>
          <Text style={styles.statusText}>Assigned Technician • Booking #LC-4821</Text>
        </View>
      </View>

      <ScrollView style={styles.chatLog} contentContainerStyle={{ padding: 16 }}>
        {messages.map((m) => (
          <View
            key={m.id}
            style={[styles.messageBubble, m.isMe ? styles.myBubble : styles.theirBubble]}
          >
            <Text style={[styles.messageText, m.isMe ? styles.myText : styles.theirText]}>
              {m.text}
            </Text>
            <Text style={[styles.timeText, m.isMe ? styles.myTime : styles.theirTime]}>
              {m.time}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Message technician..."
          placeholderTextColor={colors.textSecondary}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
          <Send size={16} color="#FFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    backgroundColor: '#FFF',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 16,
  },
  techName: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  statusText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  chatLog: {
    flex: 1,
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    marginBottom: 8,
  },
  myBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
    borderBottomRightRadius: 2,
  },
  theirBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomLeftRadius: 2,
  },
  messageText: {
    fontSize: 13,
    lineHeight: 18,
  },
  myText: {
    color: '#FFF',
  },
  theirText: {
    color: colors.textPrimary,
  },
  timeText: {
    fontSize: 9,
    marginTop: 4,
  },
  myTime: {
    color: '#E0E7FF',
    textAlign: 'right',
  },
  theirTime: {
    color: colors.textSecondary,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    alignItems: 'center',
    gap: 8,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 13,
    color: colors.textPrimary,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
