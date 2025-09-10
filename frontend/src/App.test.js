import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('renders Home link in navbar', () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  // Replace 'Home' with actual text from your Navbar if different
  const navbarElement = screen.getByText(/home/i);
  expect(navbarElement).toBeInTheDocument();
});