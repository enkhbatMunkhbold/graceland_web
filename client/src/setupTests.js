// Extend Jest with DOM-specific assertions and browser APIs missing from jsdom.
import '@testing-library/jest-dom';

class ResizeObserverMock {
  observe() {}

  unobserve() {}

  disconnect() {}
}

global.ResizeObserver = ResizeObserverMock;
