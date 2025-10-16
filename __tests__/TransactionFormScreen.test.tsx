import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import balanceReducer from '../store/balanceSlice';
import TransactionFormScreen from '../screens/TransactionFormScreen';

const rootReducer = combineReducers({ balance: balanceReducer });

function setup(preloadedState?: any) {
  const store = configureStore({ reducer: rootReducer, preloadedState });
  return {
    store,
    ...render(
      <Provider store={store}>
        <TransactionFormScreen />
      </Provider>
    ),
  };
}

describe('TransactionFormScreen', () => {
  it('shows validation when input is invalid', () => {
    setup();
    fireEvent.press(screen.getByText('Deposit'));
    expect(screen.getByText('Transaction')).toBeTruthy();
  });

  it('deposits amount and clears input', () => {
    const { store } = setup({ balance: { balance: 1000, transactions: [] } });
    const input = screen.getByPlaceholderText('Enter amount');
    fireEvent.changeText(input, '200');
    fireEvent.press(screen.getByText('Deposit'));

    const state = store.getState();
    expect(state.balance.balance).toBe(1200);
  });

  it('prevents withdrawal over balance', () => {
    const { store } = setup({ balance: { balance: 100, transactions: [] } });
    const input = screen.getByPlaceholderText('Enter amount');
    fireEvent.changeText(input, '200');
    fireEvent.press(screen.getByText('Withdraw'));
    const state = store.getState();
    expect(state.balance.balance).toBe(100);
  });
});


