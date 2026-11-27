import { render, screen } from '@testing-library/react';
import { KpiBar } from './KpiBar';
import { generateDeals } from '../mocks/data';

describe('KpiBar', () => {
  it('summarizes the deals it receives', () => {
    const deals = generateDeals(3).map((d, i) => ({
      ...d,
      stage: (['Sourcing', 'IC Review', 'Closed'] as const)[i],
      enterpriseValueM: 100,
    }));
    render(<KpiBar deals={deals} />);
    expect(screen.getByTestId('kpi-Deals')).toHaveTextContent('3');
    expect(screen.getByTestId('kpi-Active')).toHaveTextContent('2');
    expect(screen.getByTestId('kpi-Active pipeline EV')).toHaveTextContent('$200M');
    expect(screen.getByTestId('kpi-In IC review')).toHaveTextContent('1');
  });
});
