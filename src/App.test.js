// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTGateway title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTGateway/i);
    expect(titleElement).toBeInTheDocument();
});
