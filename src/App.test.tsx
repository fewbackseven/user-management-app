import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Landing from './pages/Landing';

test('renders the beauty storefront landing page', () => {
  render(<BrowserRouter><Landing /></BrowserRouter>);
  expect(screen.getByRole('heading', { name: /beauty that feels like you/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /shop by category/i })).toBeInTheDocument();
});
