import { screen } from '@testing-library/react';
import App from './App';
import { renderWithClient } from './test/renderWithClient';

describe('App', () => {
  it('loads the pipeline and shows the deal count', async () => {
    renderWithClient(<App />);
    expect(screen.getByText(/loading deals/i)).toBeInTheDocument();
    expect(await screen.findByTestId('kpi-Deals')).toHaveTextContent('500');
  });
});
