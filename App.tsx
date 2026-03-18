import React from 'react';
import { Router } from './routes/Router';
import { isPaymentsEnabled } from './lib/paymentConfig';

console.log('Payments enabled:', isPaymentsEnabled);

const App: React.FC = () => {
  return <Router />;
};

export default App;
