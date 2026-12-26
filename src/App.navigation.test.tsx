import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Capacitor } from '@capacitor/core';
import { App as NativeApp } from '@capacitor/app';
import App from './App';

jest.mock('@capacitor/core', () => ({
  Capacitor: { isNativePlatform: jest.fn() },
}));
jest.mock('@capacitor/app', () => ({
  App: { addListener: jest.fn(), minimizeApp: jest.fn() },
}));

let pressBack: () => void;

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  (Capacitor.isNativePlatform as jest.Mock).mockReturnValue(false);
  (NativeApp.minimizeApp as jest.Mock).mockClear();
  (NativeApp.addListener as jest.Mock).mockReset().mockImplementation((_event, handler) => {
    pressBack = handler;
    return Promise.resolve({ remove: jest.fn() });
  });
});

test('the menu button opens the menu, and choosing a page closes it', () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: /toggle navigation/i });

  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');

  fireEvent.click(screen.getByRole('link', { name: 'Contact' }));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(window.location.pathname).toBe('/Contact');
});

test('Android Back returns to the calculator, then leaves the app', () => {
  (Capacitor.isNativePlatform as jest.Mock).mockReturnValue(true);
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'About' }));

  act(() => pressBack());
  expect(window.location.pathname).toBe('/');
  expect(NativeApp.minimizeApp).not.toHaveBeenCalled();

  act(() => pressBack());
  expect(NativeApp.minimizeApp).toHaveBeenCalledTimes(1);
});

test('the website does not listen for Android Back', () => {
  render(<App />);
  expect(NativeApp.addListener).not.toHaveBeenCalled();
});
