/**
 * @jest-environment jsdom
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { StrictMode } from 'react';

// Mock the document.getElementById and createRoot functions
document.getElementById = jest.fn(() => {
  const element = document.createElement('div');
  element.id = 'root';
  return element;
});

jest.mock('react-dom/client', () => ({
  createRoot: jest.fn(() => ({
    render: jest.fn(),
  })),
}));

describe('Index.tsx', () => {
  it('should render the App component within StrictMode', () => {
    // Call the index.tsx to execute the code that renders the app
    require('./index.tsx');

    // Assert that createRoot is called with the correct element
    expect(document.getElementById).toHaveBeenCalledWith('root');
    expect(createRoot).toHaveBeenCalledWith(document.getElementById('root'));

    // Assert that the render method is called with StrictMode wrapping the App component
    const mockCreateRoot = (createRoot as jest.MockedFunction<typeof createRoot>);
    const mockRender = (mockCreateRoot().render as jest.MockedFunction<any>); // Cast to 'any' to avoid TS errors

    expect(mockRender).toHaveBeenCalledWith(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });

  it('should not throw an error during rendering', () => {
    // Arrange
    const renderCall = () => {
        require('./index.tsx');
    };

    // Act & Assert
    expect(renderCall).not.toThrow();
  });

  it('should successfully mock createRoot and render', () => {
    // Act
    require('./index.tsx'); // Ensure the code runs

    // Assert
    expect(createRoot).toHaveBeenCalled();
  });
});