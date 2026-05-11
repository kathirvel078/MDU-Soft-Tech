import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import ErrorBoundary from './components/ErrorBoundary';
import { NavigationProvider } from './context/NavigationContext';

const App = () => {
  return (
    <ErrorBoundary>
      <NavigationProvider>
        <MainLayout>
          <Home />
        </MainLayout>
      </NavigationProvider>
    </ErrorBoundary>
  );
};

export default App;
