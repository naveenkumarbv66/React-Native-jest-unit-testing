import { Provider } from 'react-redux';
import store from './store/store';
import AppContent from './screens/AppContentScreen'

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}