import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom эмулирует браузерный DOM, чтобы тесты могли рендерить компоненты
    environment: 'jsdom',
    // глобальные describe/it/expect + автоочистка DOM между тестами
    globals: true,
  },
});
