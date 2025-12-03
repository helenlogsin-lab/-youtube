import { SavedData } from '../types';

const STORAGE_KEY = 'viralscript_data';
const API_KEY_STORAGE = 'viralscript_api_key';

/**
 * localStorage에서 저장된 대본 데이터를 불러옵니다.
 */
export const loadSavedData = (): SavedData | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data) as SavedData;
  } catch (error) {
    console.error('Failed to load saved data:', error);
    return null;
  }
};

/**
 * 대본 데이터를 localStorage에 저장합니다.
 */
export const saveData = (data: SavedData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save data:', error);
  }
};

/**
 * 저장된 데이터를 삭제합니다.
 */
export const clearSavedData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear saved data:', error);
  }
};

/**
 * API Key를 localStorage에 저장합니다.
 */
export const saveApiKey = (apiKey: string): void => {
  try {
    localStorage.setItem(API_KEY_STORAGE, apiKey);
  } catch (error) {
    console.error('Failed to save API key:', error);
  }
};

/**
 * localStorage에서 API Key를 불러옵니다.
 */
export const loadApiKey = (): string | null => {
  try {
    return localStorage.getItem(API_KEY_STORAGE);
  } catch (error) {
    console.error('Failed to load API key:', error);
    return null;
  }
};

/**
 * 저장된 API Key를 삭제합니다.
 */
export const clearApiKey = (): void => {
  try {
    localStorage.removeItem(API_KEY_STORAGE);
  } catch (error) {
    console.error('Failed to clear API key:', error);
  }
};
