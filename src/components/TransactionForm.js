import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const initialForm = {
  title: '',
  amount: '',
  type: 'expense',
};

export default function TransactionForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialForm);

  const handleSave = async () => {
    const parsedAmount = Number(form.amount);

    if (!form.title.trim() || !parsedAmount) {
      return;
    }

    await onSubmit({
      title: form.title.trim(),
      amount: parsedAmount,
      type: form.type,
    });

    setForm(initialForm);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Tambah Transaksi</Text>
      <TextInput
        placeholder="Contoh: Beli makan"
        style={styles.input}
        value={form.title}
        onChangeText={(value) => setForm((prev) => ({ ...prev, title: value }))}
      />
      <TextInput
        placeholder="Nominal"
        keyboardType="numeric"
        style={styles.input}
        value={form.amount}
        onChangeText={(value) => setForm((prev) => ({ ...prev, amount: value }))}
      />
      <View style={styles.typeContainer}>
        {['expense', 'income'].map((type) => {
          const active = form.type === type;
          return (
            <Pressable
              key={type}
              style={[styles.typeButton, active && styles.typeButtonActive]}
              onPress={() => setForm((prev) => ({ ...prev, type }))}
            >
              <Text style={[styles.typeLabel, active && styles.typeLabelActive]}>
                {type === 'expense' ? 'Pengeluaran' : 'Pemasukan'}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable style={styles.saveButton} onPress={handleSave} disabled={loading}>
        <Text style={styles.saveButtonText}>{loading ? 'Menyimpan...' : 'Simpan'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d6d6d6',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  typeButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d6d6d6',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  typeButtonActive: {
    borderColor: '#0ea5e9',
    backgroundColor: '#e0f2fe',
  },
  typeLabel: {
    color: '#334155',
  },
  typeLabelActive: {
    color: '#0369a1',
    fontWeight: '700',
  },
  saveButton: {
    backgroundColor: '#0f172a',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
