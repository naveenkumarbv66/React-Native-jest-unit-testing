// Import configureStore from Redux Toolkit
// WHY: configureStore is a simplified way to set up a Redux store
// It includes good defaults like Redux DevTools, middleware, and development checks
// It's the recommended way to create a store in modern Redux applications
import { configureStore } from '@reduxjs/toolkit';

// Import the balance reducer from our slice
// WHY: The reducer defines how the balance state changes in response to actions
// It's the core logic that manages our application's balance-related state
import balanceReducer from './balanceSlice';

// Create and configure the Redux store
// WHY: The store is the central hub that holds the entire application state
// It provides methods to dispatch actions and subscribe to state changes
/** @type {import('redux').ReducersMapObject} */
const reducers = {
  // WHY: The reducer object maps state keys to their respective reducers
  // 'balance' is the key that will be used to access balance state in components
  // balanceReducer handles all actions related to balance management
  balance: balanceReducer,
};

export const store = configureStore({ reducer: reducers });

// Export the store as default for easy importing
// WHY: This allows other parts of the app to import the store easily
// Components and other modules can import this store to access Redux functionality
export default store;
