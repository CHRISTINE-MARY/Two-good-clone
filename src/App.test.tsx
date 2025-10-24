import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the components to isolate App component's testing
jest.mock('./Components/Navbar', () => () => <div data-testid="navbar">Navbar Mock</div>);
jest.mock('./Components/Hero', () => () => <div data-testid="hero">Hero Mock</div>);
jest.mock('./Components/Cards', () => () => <div data-testid="cards">Cards Mock</div>);
jest.mock('./Components/About us', () => () => <div data-testid="about-us">AboutUs Mock</div>);
jest.mock('./Components/Products', () => () => <div data-testid="products">Products Mock</div>);
jest.mock('./Components/Review', () => () => <div data-testid="review">Review Mock</div>);
jest.mock('./Components/ImpactSection', () => () => <div data-testid="impact-section">ImpactSection Mock</div>);
jest.mock('./Components/Footer', () => () => <div data-testid="footer">Footer Mock</div>);

describe('App Component', () => {
  it('renders the App component without errors', () => {
    render(<App />);
  });

  it('renders all child components', () => {
    render(<App />);

    expect(screen.getByTestId('navbar')).toBeInTheDocument();
    expect(screen.getByTestId('hero')).toBeInTheDocument();
    expect(screen.getByTestId('cards')).toBeInTheDocument();
    expect(screen.getByTestId('about-us')).toBeInTheDocument();
    expect(screen.getByTestId('products')).toBeInTheDocument();
    expect(screen.getByTestId('review')).toBeInTheDocument();
    expect(screen.getByTestId('impact-section')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });

  it('renders the main div with p-4 class', () => {
    const { container } = render(<App />);
    const mainDiv = container.firstChild;
    expect(mainDiv).toHaveClass('p-4');
  });

  it('renders the components in the correct order', () => {
    render(<App />);
    const componentsOrder = [
      screen.getByTestId('navbar'),
      screen.getByTestId('hero'),
      screen.getByTestId('cards'),
      screen.getByTestId('about-us'),
      screen.getByTestId('products'),
      screen.getByTestId('review'),
      screen.getByTestId('impact-section'),
      screen.getByTestId('footer'),
    ];

    for (let i = 0; i < componentsOrder.length - 1; i++) {
      expect(componentsOrder[i].compareDocumentPosition(componentsOrder[i + 1])).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING
      );
    }
  });
});