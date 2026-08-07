import React, { useState } from 'react'
import { StyleSheet, View, Text, TouchableOpacity, FlatList } from 'react-native'
import { StatusBar } from 'expo-status-bar'

export default function HomeScreen({ navigation }) {
  const [transactions] = useState([
    { id: '1', description: 'Groceries', amount: 50, type: 'expense', date: '2026-04-20' },
    { id: '2', description: 'Salary', amount: 3000, type: 'income', date: '2026-04-19' },
    { id: '3', description: 'Transport', amount: 20, type: 'expense', date: '2026-04-18' },
  ])

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpense

  const recentTransactions = transactions.slice(0, 3)

  const renderItem = ({ item }) => (
    <View style={styles.transactionItem}>
      <View style={styles.transactionInfo}>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <Text style={[styles.amount, item.type === 'income' ? styles.income : styles.expense]}>
        {item.type === 'income' ? '+' : '-'}${item.amount}
      </Text>
    </View>
  )

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Balance</Text>
        <Text style={styles.balance}>${balance}</Text>
        <View style={styles.cardBottom}>
          <View style={styles.cardBottomSame}>
            <Text style={styles.incomeLabel}>Income</Text>
            <Text style={[styles.amountText, styles.incomeText]}>+${totalIncome}</Text>
          </View>
          <View style={styles.cardBottomSame}>
            <Text style={styles.expenseLabel}>Expense</Text>
            <Text style={[styles.amountText, styles.expenseText]}>-${totalExpense}</Text>
          </View>
        </View>
      </View>

      <View style={styles.recentTitle}>
        <Text style={styles.recentTitleText}>Recent Transactions</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AllTransactions')}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={recentTransactions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={styles.recentTransactions}
      />

      <View style={styles.addButton}>
        <TouchableOpacity 
          style={styles.plusButton}
          onPress={() => navigation.navigate('Add')}
        >
          <Text style={styles.plusButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
    padding: 10,
  },
  card: {
    backgroundColor: "#2C6BED",
    alignItems: "center",
    width: "100%",
    padding: 20,
    borderRadius: 10,
    marginVertical: 20,
  },
  cardTitle: {
    color: "white",
    fontSize: 16,
  },
  balance: {
    color: "white",
    fontSize: 36,
    fontWeight: "bold",
    marginVertical: 10,
  },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 10,
  },
  cardBottomSame: {
    alignItems: "center",
  },
  incomeLabel: {
    color: "white",
    fontSize: 14,
  },
  expenseLabel: {
    color: "white",
    fontSize: 14,
  },
  amountText: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 4,
  },
  incomeText: {
    color: "#90EE90",
  },
  expenseText: {
    color: "#FFB6C1",
  },
  recentTitle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 10,
  },
  recentTitleText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  recentTransactions: {
    width: "100%",
  },
  seeAll: {
    fontWeight: "bold",
    color: "#2C6BED",
    fontSize: 16,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  transactionInfo: {
    flex: 1,
  },
  description: {
    fontSize: 16,
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  income: {
    color: 'green',
  },
  expense: {
    color: 'red',
  },
  addButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  plusButton: {
    backgroundColor: "#2C6BED",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  plusButtonText: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },
})