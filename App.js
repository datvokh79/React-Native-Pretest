import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';

const EMPTY_MESSAGE = 'Chưa lưu nội dung';

export default function App() {
  const [text, setText] = useState('');
  const [savedText, setSavedText] = useState('');
  const [hint, setHint] = useState('');

  function handleChange(value) {
    setText(value);
    setHint('');
  }

  function handleSave() {
    const trimmed = text.trim();
    if (trimmed === '') {
      setHint('Vui lòng nhập nội dung trước khi lưu.');
      return;
    }
    setSavedText(trimmed);
    setText(trimmed);
    setHint('');
  }

  function handleClear() {
    setText('');
    setSavedText('');
    setHint('');
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#f8fafc',
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 16 }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        value={text}
        onChangeText={handleChange}
        placeholder="Nhập nội dung cần ghi nhớ"
        style={{
          borderWidth: 1,
          borderColor: '#cbd5e1',
          borderRadius: 10,
          padding: 12,
          fontSize: 16,
          backgroundColor: 'white',
          marginBottom: 12,
        }}
      />

      {hint ? (
        <Text style={{ color: '#b91c1c', marginBottom: 12 }}>{hint}</Text>
      ) : null}

      <Pressable
        onPress={handleSave}
        hitSlop={8}
        style={({ pressed }) => ({
          backgroundColor: pressed ? '#1d4ed8' : '#2563eb',
          paddingVertical: 14,
          borderRadius: 10,
          alignItems: 'center',
          marginBottom: 10,
        })}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Lưu</Text>
      </Pressable>

      <Pressable
        onPress={handleClear}
        hitSlop={8}
        style={({ pressed }) => ({
          backgroundColor: pressed ? '#cbd5e1' : '#e2e8f0',
          paddingVertical: 14,
          borderRadius: 10,
          alignItems: 'center',
          marginBottom: 20,
        })}
      >
        <Text style={{ fontWeight: 'bold' }}>Xóa</Text>
      </Pressable>

      <View
        style={{
          backgroundColor: 'white',
          borderWidth: 1,
          borderColor: '#e2e8f0',
          borderRadius: 12,
          padding: 16,
        }}
      >
        <Text style={{ fontSize: 18, lineHeight: 26, color: '#334155' }}>
          {savedText ? `Nội dung đã lưu: ${savedText}` : EMPTY_MESSAGE}
        </Text>
      </View>
    </View>
  );
}
