import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import App from './App';
import { createQueryClient } from './queryClient';
import './styles.css';

async function enableMocking() {
  // The backend is mocked in the browser with MSW (Mock Service Worker).
  const { worker } = await import('./mocks/browser');
  return worker.start({ onUnhandledRequest: 'bypass', quiet: true });
}

const queryClient = createQueryClient();

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <App />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </StrictMode>,
  );
});
