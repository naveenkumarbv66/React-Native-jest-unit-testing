import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Alert,
} from 'react-native';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import store from '../store/store';
import { deposit, withdraw, resetBalance } from '../store/balanceSlice';

const TransactionFormScreen = () => {
    const [amount, setAmount] = useState('');

    const dispatch = useDispatch();

    const handleDeposit = () => {
        const depositAmount = parseFloat(amount);
        if (isNaN(depositAmount) || depositAmount <= 0) {
            Alert.alert('Invalid Amount', 'Please enter a valid positive amount');
            return;
        }

        dispatch(deposit(depositAmount));

        setAmount(''); // Clear input field after successful deposit
        Alert.alert('Success', `Deposited $${depositAmount.toFixed(2)}`);
    };

    const handleWithdraw = () => {
        const withdrawAmount = parseFloat(amount);
        if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
            Alert.alert('Invalid Amount', 'Please enter a valid positive amount');
            return;
        }

        const currentBalance = store.getState().balance.balance;
        if (withdrawAmount > currentBalance) {
            Alert.alert('Insufficient Funds', 'You cannot withdraw more than your current balance');
            return;
        }

        dispatch(withdraw(withdrawAmount));

        setAmount(''); // Clear input field after successful withdrawal
        Alert.alert('Success', `Withdrew $${withdrawAmount.toFixed(2)}`);
    };

    const handleReset = () => {
        Alert.alert(
            'Reset Balance',
            'Are you sure you want to reset your balance to $1000?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Reset',
                    style: 'destructive',
                    onPress: () => {
                        dispatch(resetBalance());
                        Alert.alert('Success', 'Balance reset to $1000');
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Transaction</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter amount"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholderTextColor="#999"
            />

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={[styles.button, styles.depositButton]} onPress={handleDeposit}>
                    <Text style={styles.buttonText}>Deposit</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, styles.withdrawButton]} onPress={handleWithdraw}>
                    <Text style={styles.buttonText}>Withdraw</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={handleReset}>
                <Text style={styles.resetButtonText}>Reset Balance</Text>
            </TouchableOpacity>
        </View>
    );
}

export default TransactionFormScreen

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