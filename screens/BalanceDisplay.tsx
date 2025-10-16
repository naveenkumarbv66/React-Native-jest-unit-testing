import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'

import { useSelector } from 'react-redux';


const BalanceDisplay = () => {
    type Transaction = { id: number; type: 'deposit' | 'withdrawal'; amount: number; timestamp: string };
    interface BalanceState { balance: number; transactions: Transaction[] }
    interface RootState { balance: BalanceState }

    const balance = useSelector((state: RootState) => state.balance.balance);

    const transactions = useSelector((state: RootState) => state.balance.transactions);

    return (
        <View style={styles.balanceContainer}>
            <Text style={styles.balanceLabel}>Current Balance</Text>
            <Text style={styles.balanceAmount}>${balance.toFixed(2)}</Text>

            <View style={styles.transactionsContainer}>
                <Text style={styles.transactionsTitle}>Recent Transactions</Text>
                <ScrollView style={styles.transactionsList} showsVerticalScrollIndicator={false}>
                    {transactions.length === 0 ? (
                        <Text style={styles.noTransactions}>No transactions yet</Text>
                    ) : (
                        transactions.slice(-5).reverse().map((transaction) => (
                            <View key={transaction.id} style={styles.transactionItem}>
                                <View style={styles.transactionInfo}>
                                    <Text style={styles.transactionType}>
                                        {transaction.type === 'deposit' ? 'Deposit' : 'Withdrawal'}
                                    </Text>
                                    <Text style={styles.transactionDate}>
                                        {new Date(transaction.timestamp).toLocaleDateString()}
                                    </Text>
                                </View>
                                <Text style={[
                                    styles.transactionAmount,
                                    { color: transaction.type === 'deposit' ? '#4CAF50' : '#F44336' }
                                ]}>
                                    {transaction.type === 'deposit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                                </Text>
                            </View>
                        ))
                    )}
                </ScrollView>
            </View>
        </View>
    );
}

export default BalanceDisplay

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#2196F3',
        padding: 20,
        paddingTop: 40,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#E3F2FD',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    balanceContainer: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    balanceLabel: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 10,
    },
    balanceAmount: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#2196F3',
        textAlign: 'center',
        marginBottom: 20,
    },
    transactionsContainer: {
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 15,
    },
    transactionsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    transactionsList: {
        maxHeight: 200,
    },
    noTransactions: {
        textAlign: 'center',
        color: '#999',
        fontStyle: 'italic',
        padding: 20,
    },
    transactionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    transactionInfo: {
        flex: 1,
    },
    transactionType: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    transactionDate: {
        fontSize: 12,
        color: '#666',
    },
    transactionAmount: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    formContainer: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    formTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        marginBottom: 20,
        backgroundColor: '#fafafa',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    button: {
        flex: 1,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    depositButton: {
        backgroundColor: '#4CAF50',
    },
    withdrawButton: {
        backgroundColor: '#F44336',
    },
    resetButton: {
        backgroundColor: '#FF9800',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    resetButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});