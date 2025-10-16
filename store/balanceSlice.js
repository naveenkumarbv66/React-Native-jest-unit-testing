// Import createSlice from Redux Toolkit
// WHY: createSlice is a utility that automatically generates action creators and action types
// It reduces boilerplate code by combining reducers, actions, and action types in one place
import { createSlice } from '@reduxjs/toolkit';

// Define initial state for the balance slice
// WHY: Initial state provides the default values when the app first loads
// It ensures the app has predictable starting values and prevents undefined errors
const initialState = {
  balance: 1000, // Starting balance - sets initial account balance
  transactions: [] // Empty array to store transaction history
};

// Create the balance slice using Redux Toolkit's createSlice
// WHY: createSlice automatically generates:
// 1. Action creators (deposit, withdraw, resetBalance)
// 2. Action types ('balance/deposit', 'balance/withdraw', 'balance/resetBalance')
// 3. Reducer function that handles state updates
const balanceSlice = createSlice({
  name: 'balance', // Name of the slice - used as prefix for action types
  initialState, // Initial state object defined above
  reducers: {
    // DEPOSIT REDUCER
    // WHY: Handles adding money to the account balance
    // WHEN: User wants to deposit money into their account
    deposit: (state, action) => {
      const amount = action.payload; // Extract amount from action payload
      state.balance += amount; // Update balance by adding the deposit amount
      // WHY: Direct state mutation is safe in Redux Toolkit due to Immer integration
      // Immer creates a draft copy and applies changes immutably under the hood
      
      state.transactions.push({
        id: Date.now(), // Unique ID using timestamp
        type: 'deposit', // Transaction type for identification
        amount, // Amount deposited
        timestamp: new Date().toISOString() // ISO timestamp for record keeping
      });
      // WHY: Push to transactions array to maintain transaction history
      // This allows users to see their transaction history and audit trail
    },
    
    // WITHDRAWAL REDUCER
    // WHY: Handles removing money from the account balance
    // WHEN: User wants to withdraw money from their account
    withdraw: (state, action) => {
      const amount = action.payload; // Extract amount from action payload
      
      // WHY: Check if sufficient funds exist before allowing withdrawal
      // This prevents negative balance and maintains data integrity
      if (state.balance >= amount) {
        state.balance -= amount; // Update balance by subtracting withdrawal amount
        
        state.transactions.push({
          id: Date.now(), // Unique ID using timestamp
          type: 'withdrawal', // Transaction type for identification
          amount, // Amount withdrawn
          timestamp: new Date().toISOString() // ISO timestamp for record keeping
        });
        // WHY: Only record transaction if withdrawal is successful
        // This ensures transaction history only contains valid transactions
      }
      // WHY: If insufficient funds, do nothing - no state change occurs
      // This maintains data integrity and prevents invalid transactions
    },
    
    // RESET BALANCE REDUCER
    // WHY: Allows resetting the account to initial state
    // WHEN: User wants to start fresh or reset their account
    resetBalance: (state) => {
      state.balance = 1000; // Reset balance to initial value
      state.transactions = []; // Clear all transaction history
      // WHY: Reset both balance and transactions to provide complete fresh start
      // This is useful for testing, demo purposes, or account reset functionality
    }
  }
});

// Export action creators for use in components
// WHY: Action creators are functions that return action objects
// They provide a clean interface for components to dispatch actions
// Components import these and call them with dispatch() to trigger state changes
export const { deposit, withdraw, resetBalance } = balanceSlice.actions;

// Export the reducer for use in store configuration
// WHY: The reducer handles state updates based on dispatched actions
// It's the core function that determines how state changes in response to actions
export default balanceSlice.reducer;
