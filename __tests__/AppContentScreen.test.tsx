import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import balanceReducer from '../store/balanceSlice';
import AppContentScreen from '../screens/AppContentScreen';

function renderWithStore() {
  const store = configureStore({ reducer: { balance: balanceReducer } });
  return render(
    <Provider store={store}>
      <AppContentScreen />
    </Provider>
  );
}

describe('AppContentScreen', () => {
  it('renders header and child components', () => {
    renderWithStore();
    expect(screen.getByText('Banking App')).toBeTruthy();
    expect(screen.getByText('Manage your balance with Redux')).toBeTruthy();
    expect(screen.getByText('Current Balance')).toBeTruthy();
    expect(screen.getByText('Transaction')).toBeTruthy();
  });
});


