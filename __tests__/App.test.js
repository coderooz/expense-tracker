import { render } from '@testing-library/react-native';
import React from 'react';

import App from '../App';

jest.mock('firebase/app', () => ({
  initializeApp: jest.fn(() => ({})),
}));

jest.mock('firebase/auth', () => ({
  getAuth: jest.fn(() => ({})),
}));

jest.mock('firebase/firestore', () => ({
  getFirestore: jest.fn(() => ({})),
}));

describe('App', () => {
  it('renders without crashing', () => {
    const tree = render(<App />);
    expect(tree).toBeTruthy();
  });
});
