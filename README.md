# Redux Banking App - React Native Expo

A comprehensive React Native banking application demonstrating Redux Toolkit implementation with balance management, transaction history, and modern UI design.

## 🏦 Features

- **Balance Management**: View current balance with real-time updates
- **Deposit Functionality**: Add money to account with validation
- **Withdrawal Functionality**: Remove money with insufficient funds protection
- **Transaction History**: Track all deposits and withdrawals with timestamps
- **Reset Balance**: Reset account to initial state
- **Modern UI**: Clean, responsive design with Material Design principles

## 📱 Screenshots

The app features a modern banking interface with:
- Prominent balance display
- Intuitive transaction forms
- Color-coded transaction history
- Responsive design for all screen sizes

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Expo CLI
- React Native development environment
- iOS Simulator or Android Emulator (or physical device with Expo Go)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ReduxRectNative
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on physical device

## 🏗️ Project Structure

```
ReduxRectNative/
├── store/
│   ├── balanceSlice.js    # Redux slice for balance management
│   └── store.js           # Redux store configuration
├── App.js                 # Main application component
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🔧 Redux Implementation

### Why Redux Toolkit?

Redux Toolkit is the modern, recommended way to write Redux logic. It provides:

- **Less Boilerplate**: Reduces the amount of code needed for Redux
- **Better Developer Experience**: Built-in DevTools and middleware
- **Immutability**: Automatic immutable updates with Immer
- **Type Safety**: Better TypeScript support
- **Performance**: Optimized for React applications

### Redux Architecture

#### 1. Store (`store/store.js`)
```javascript
// Central state management hub
export const store = configureStore({
  reducer: {
    balance: balanceReducer,  // Maps to balance slice
  },
});
```

**Why use configureStore?**
- Automatically sets up Redux DevTools
- Includes Redux Thunk middleware
- Provides development checks
- Optimized for production builds

#### 2. Slice (`store/balanceSlice.js`)
```javascript
// Defines state structure and update logic
const balanceSlice = createSlice({
  name: 'balance',
  initialState: { balance: 1000, transactions: [] },
  reducers: {
    deposit: (state, action) => { /* update logic */ },
    withdraw: (state, action) => { /* update logic */ },
    resetBalance: (state) => { /* reset logic */ }
  }
});
```

**Why use createSlice?**
- Automatically generates action creators
- Reduces boilerplate code
- Provides immutable updates with Immer
- Combines reducers, actions, and types in one place

#### 3. Components (`App.js`)
```javascript
// Reading state
const balance = useSelector((state) => state.balance.balance);

// Updating state
const dispatch = useDispatch();
dispatch(deposit(amount));
```

**Why use hooks?**
- `useSelector`: Automatically re-renders when state changes
- `useDispatch`: Provides clean interface for state updates
- `Provider`: Makes store available to all components

## 📚 Redux Concepts Explained

### 1. Store
**What**: Central repository for all application state
**Why**: Provides single source of truth for data
**When**: Use for global state that multiple components need
**Where**: Configured once at app root, accessed throughout the app

### 2. Actions
**What**: Plain JavaScript objects describing what happened
**Why**: Provide clear, predictable way to describe state changes
**When**: Every time you want to change state
**Where**: Dispatched from components, handled by reducers

### 3. Reducers
**What**: Pure functions that specify how state changes
**Why**: Ensure predictable state updates
**When**: In response to dispatched actions
**Where**: Defined in slices, called automatically by Redux

### 4. Selectors
**What**: Functions that extract specific pieces of state
**Why**: Allow components to subscribe to only needed data
**When**: When components need to read state
**Where**: Used with useSelector hook in components

## 🎯 Use Cases

### When to Use Redux

#### ✅ Good Use Cases
- **Global State**: Data needed by multiple components
- **Complex State Logic**: State that changes in predictable ways
- **Time Travel Debugging**: Need to track state changes over time
- **Server State**: Managing data from APIs
- **User Authentication**: Login state, user preferences
- **Shopping Carts**: E-commerce applications
- **Form State**: Complex forms with validation
- **Real-time Data**: Chat applications, live updates

#### ❌ Avoid Redux For
- **Local Component State**: Simple UI state (modals, form inputs)
- **Temporary State**: Data that doesn't need persistence
- **Simple Applications**: Apps with minimal state requirements
- **Performance Critical**: When Redux overhead is too much

### Banking App Specific Use Cases

#### 1. Balance Management
```javascript
// WHY: Balance is global state - multiple components need access
// WHEN: User makes transactions, views balance, checks history
// WHERE: BalanceDisplay, TransactionForm components
const balance = useSelector((state) => state.balance.balance);
```

#### 2. Transaction History
```javascript
// WHY: Transaction history is shared data across components
// WHEN: User views history, makes new transactions
// WHERE: BalanceDisplay shows history, TransactionForm adds new entries
const transactions = useSelector((state) => state.balance.transactions);
```

#### 3. State Updates
```javascript
// WHY: Centralized state updates ensure consistency
// WHEN: User deposits, withdraws, or resets balance
// WHERE: TransactionForm component dispatches actions
dispatch(deposit(amount));
```

## 🔄 Data Flow

### 1. User Interaction
```
User clicks "Deposit" button
↓
Component calls handleDeposit()
↓
Validation checks (amount > 0)
↓
dispatch(deposit(amount)) called
```

### 2. Redux Processing
```
Action dispatched to store
↓
Store calls balanceSlice reducer
↓
Reducer updates state immutably
↓
Store notifies all subscribers
```

### 3. UI Update
```
Components using useSelector re-render
↓
BalanceDisplay shows new balance
↓
Transaction history updates
↓
User sees updated UI
```

## 🛠️ Development Best Practices

### 1. State Structure
```javascript
// ✅ Good: Normalized, flat structure
{
  balance: 1000,
  transactions: [
    { id: 1, type: 'deposit', amount: 100, timestamp: '...' }
  ]
}

// ❌ Avoid: Nested, complex structures
{
  user: {
    account: {
      balance: 1000,
      history: { ... }
    }
  }
}
```

### 2. Action Naming
```javascript
// ✅ Good: Clear, descriptive names
deposit, withdraw, resetBalance

// ❌ Avoid: Vague, unclear names
update, change, modify
```

### 3. Component Organization
```javascript
// ✅ Good: Separate concerns
function BalanceDisplay() {
  const balance = useSelector((state) => state.balance.balance);
  // Only handles display logic
}

function TransactionForm() {
  const dispatch = useDispatch();
  // Only handles form logic
}
```

## 🧪 Testing Redux

### How to run tests
```bash
# install dependencies (first time)
npm install

# run all tests
npm test

# run only BalanceDisplay tests
npm test -- -t BalanceDisplay

# watch mode (reruns on changes)
npm test -- --watch

# verbose output
npm test -- --verbose
```

### Component Test: BalanceDisplay
```bash
npm test -- -t BalanceDisplay
```

This repository includes a test for `screens/BalanceDisplay.tsx` at `__tests__/BalanceDisplay.test.tsx` that asserts:
- Current balance displays with two decimals
- "No transactions yet" appears when list is empty
- Recent transactions render with correct sign and labels

### Test Setup
- Jest preset: `jest-expo`
- Libraries: `@testing-library/react-native`, `@testing-library/jest-native`
- Config: see `jest` section in `package.json`

### Added Test Suites
- `__tests__/BalanceDisplay.test.tsx`: Renders balance, empty state, recent transactions
- `__tests__/TransactionFormScreen.test.tsx`: Validates input, deposits, prevents overdraft
- `__tests__/AppContentScreen.test.tsx`: Renders header and child components

### Testing Reducers
```javascript
import balanceReducer, { deposit, withdraw } from './balanceSlice';

test('should handle deposit', () => {
  const initialState = { balance: 1000, transactions: [] };
  const newState = balanceReducer(initialState, deposit(100));
  expect(newState.balance).toBe(1100);
});
```

### Testing Components
```javascript
import { render, fireEvent } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { store } from './store/store';

test('should update balance on deposit', () => {
  const { getByText } = render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  
  fireEvent.press(getByText('Deposit'));
  expect(getByText('$1100.00')).toBeTruthy();
});
```

## 🚀 Performance Optimization

### 1. Selector Optimization
```javascript
// ✅ Good: Specific selectors
const balance = useSelector((state) => state.balance.balance);

// ❌ Avoid: Selecting entire state
const state = useSelector((state) => state);
```

### 2. Memoization
```javascript
// For complex selectors
const selectTransactions = createSelector(
  [(state) => state.balance.transactions],
  (transactions) => transactions.slice(-5)
);
```

## 🔍 Debugging

### Redux DevTools
1. Install Redux DevTools Extension
2. View action history
3. Time travel debugging
4. State inspection

### Console Logging
```javascript
// Add to reducer for debugging
console.log('Previous state:', state);
console.log('Action:', action);
console.log('Next state:', newState);
```

## 📦 Dependencies

### Core Dependencies
- `@reduxjs/toolkit`: Modern Redux utilities
- `react-redux`: React bindings for Redux
- `expo`: React Native development platform
- `react-native`: Mobile app framework

### Development Dependencies
- Redux DevTools Extension (browser)
- React Native Debugger (optional)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

#### 1. "Store not found" Error
```javascript
// ✅ Solution: Wrap app with Provider
<Provider store={store}>
  <App />
</Provider>
```

#### 2. State Not Updating
```javascript
// ✅ Check: Reducer is properly exported
export default balanceSlice.reducer;

// ✅ Check: Store includes the reducer
reducer: { balance: balanceReducer }
```

#### 3. Component Not Re-rendering
```javascript
// ✅ Check: Using useSelector correctly
const balance = useSelector((state) => state.balance.balance);

// ❌ Avoid: Direct store access in components
const balance = store.getState().balance.balance;
```

## 📞 Support

For questions or issues:
1. Check the troubleshooting section
2. Review Redux Toolkit documentation
3. Open an issue on GitHub

## 🎓 Learning Resources

- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Redux Hooks](https://react-redux.js.org/api/hooks)
- [Redux Best Practices](https://redux.js.org/style-guide/style-guide)
- [React Native Documentation](https://reactnative.dev/)

---

**Happy Coding! 🚀**

This banking app demonstrates modern Redux patterns and provides a solid foundation for building scalable React Native applications with proper state management.
