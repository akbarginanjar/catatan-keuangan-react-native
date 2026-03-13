import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import TransactionForm from './src/components/TransactionForm';
import {
  createTransaction,
  removeTransaction,
  subscribeTransactions,
} from './src/services/transactionService';

function currency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [saving, setSaving] = useState(false);
  const [loadingList, setLoadingList] = useState(true);

  useEffect(() => {
    const unsub = subscribeTransactions((items) => {
      setTransactions(items);
      setLoadingList(false);
    });

    return () => unsub();
  }, []);

  const summary = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === 'income')
      .reduce((total, item) => total + Number(item.amount || 0), 0);

    const expense = transactions
      .filter((item) => item.type === 'expense')
      .reduce((total, item) => total + Number(item.amount || 0), 0);

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [transactions]);

  const handleAdd = async (form) => {
    setSaving(true);
    try {
      await createTransaction(form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <Text style={styles.title}>Catatan Keuangan</Text>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Saldo</Text>
              <Text style={styles.balance}>{currency(summary.balance)}</Text>
              <View style={styles.row}>
                <Text style={styles.income}>+ {currency(summary.income)}</Text>
                <Text style={styles.expense}>- {currency(summary.expense)}</Text>
              </View>
            </View>
            <TransactionForm onSubmit={handleAdd} loading={saving} />
            <Text style={styles.sectionTitle}>Riwayat</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={item.type === 'income' ? styles.income : styles.expense}>
                {item.type === 'income' ? '+' : '-'} {currency(item.amount)}
              </Text>
            </View>
            <Pressable onPress={() => removeTransaction(item.id)}>
              <Text style={styles.deleteText}>Hapus</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          loadingList ? (
            <ActivityIndicator color="#0f172a" />
          ) : (
            <Text style={styles.emptyText}>Belum ada transaksi.</Text>
          )
        }
        contentContainerStyle={styles.content}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 14,
  },
  summaryCard: {
    backgroundColor: '#0f172a',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  summaryTitle: {
    color: '#cbd5e1',
    marginBottom: 6,
  },
  balance: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  row: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  income: {
    color: '#16a34a',
    fontWeight: '700',
  },
  expense: {
    color: '#dc2626',
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  item: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: {
    fontWeight: '700',
    marginBottom: 4,
    color: '#0f172a',
  },
  deleteText: {
    color: '#475569',
    fontWeight: '600',
  },
  emptyText: {
    color: '#64748b',
    textAlign: 'center',
  },
});
