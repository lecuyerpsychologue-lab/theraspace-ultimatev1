// src/hooks/useLocalStorage.js
import { useState, useEffect } from 'react';

function getStorageValue(key, defaultValue) {
  const saved = localStorage.getItem(key);
  try {
    const initial = saved ? JSON.parse(saved) : defaultValue;
    return initial;
  } catch (error) {
    console.error("Erreur lors du parsing du localStorage:", error);
    return defaultValue;
  }
}

export const useLocalStorage = (key, defaultValue) => {
  const [value, setValue] = useState(() => {
    return getStorageValue(key, defaultValue);
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Erreur lors de l'écriture dans le localStorage:", error);
    }
  }, [key, value]);

  const resetValue = () => {
    setValue(defaultValue);
  };
  
  return [value, setValue, resetValue];
};