import { it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useLocalStorage from '../hooks/useLocalStorage.js';

it('returns the initial value when nothing is stored', () => {
  const { result } = renderHook(() => useLocalStorage('theme', 'light'));
  expect(result.current[0]).toBe('light');
});

it('saves a new value to localStorage', () => {
  const { result } = renderHook(() => useLocalStorage('theme', 'light'));
  act(() => result.current[1]('dark'));
  expect(result.current[0]).toBe('dark');
  expect(JSON.parse(localStorage.getItem('theme'))).toBe('dark');
});

it('restores a previously stored value', () => {
  localStorage.setItem('favorites', JSON.stringify(['1', '2']));
  const { result } = renderHook(() => useLocalStorage('favorites', []));
  expect(result.current[0]).toEqual(['1', '2']);
});

it('falls back to the initial value when stored JSON is broken', () => {
  localStorage.setItem('cart', '{not json');
  const { result } = renderHook(() => useLocalStorage('cart', []));
  expect(result.current[0]).toEqual([]);
});
