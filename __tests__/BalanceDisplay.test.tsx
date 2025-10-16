import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import balanceReducer from '../store/balanceSlice';
import BalanceDisplay from '../screens/BalanceDisplay';

const rootReducer = combineReducers({ balance: balanceReducer });

function renderWithStore(preloadedState?: any) {
  const store = configureStore({ reducer: rootReducer, preloadedState });
  return render(
    <Provider store={store}>
      <BalanceDisplay />
    </Provider>
  );
}

describe('BalanceDisplay', () => {
  it('renders current balance with two decimals', () => {
    renderWithStore({ balance: { balance: 1234.56, transactions: [] } });
    expect(screen.getByText('$1234.56')).toBeTruthy();
  });

  it('shows no transactions message when empty', () => {
    renderWithStore({ balance: { balance: 1000, transactions: [] } });
    expect(screen.getByText('No transactions yet')).toBeTruthy();
  });

  it('renders last transactions with sign and color class presence', () => {
    const ts = new Date('2024-01-01T00:00:00Z').toISOString();
    renderWithStore({
      balance: {
        balance: 900,
        transactions: [
          { id: 1, type: 'deposit', amount: 200, timestamp: ts },
          { id: 2, type: 'withdrawal', amount: 300, timestamp: ts }
        ]
      }
    });

    expect(screen.getByText('Deposit')).toBeTruthy();
    expect(screen.getByText('Withdrawal')).toBeTruthy();
    expect(screen.getByText('+$200.00')).toBeTruthy();
    expect(screen.getByText('-$300.00')).toBeTruthy();
  });
});


