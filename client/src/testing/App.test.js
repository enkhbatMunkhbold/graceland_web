import { render, screen } from '@testing-library/react';
import App from '../App';

jest.mock('../context/UserContext', () => {
  const React = require('react');
  const UserContext = React.createContext({ user: null, isLoading: false });
  return {
    __esModule: true,
    default: UserContext,
    UserProvider: ({ children }) => (
      <UserContext.Provider value={{ user: null, isLoading: false }}>
        {children}
      </UserContext.Provider>
    ),
  };
});

jest.mock('../components/Home', () => () => <main>Church home page</main>);

test('renders the public home page', () => {
  window.history.pushState({}, '', '/home');
  window.scrollTo = jest.fn();
  render(<App />);
  expect(screen.getByText('Church home page')).toBeInTheDocument();
});
