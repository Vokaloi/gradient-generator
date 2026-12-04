// Эталонный набор тестов (Vitest + Testing Library).
// Запуск: npm test
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import App from './App.jsx';

describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('рендерит заголовок', () => {
    render(<App />);
    const heading = screen.getByRole('heading', {
      name: /генератор градиентов/i,
    });
    expect(heading).toBeTruthy();
    expect(heading.textContent).toBe('Генератор градиентов');
  });

  it('показывает начальные цвета и CSS-градиент', () => {
    render(<App />);

    expect(screen.getByTestId('color-1').textContent).toBe('#ff6b6b');
    expect(screen.getByTestId('color-2').textContent).toBe('#4ecdc4');

    const css = screen.getByTestId('gradient-css');
    expect(css.textContent).toBe(
      'linear-gradient(135deg, #ff6b6b, #4ecdc4)'
    );
  });

    it('у превью фон совпадает с показанным CSS-градиентом', () => {
    render(<App />);

    const preview = screen.getByTestId('preview');
    
    // jsdom автоматически конвертирует hex-цвета (#ff6b6b) 
    // в формат rgb(255, 107, 107) в атрибуте style.
    // Поэтому мы проверяем наличие правильного угла и цветов в rgb-формате.
    const styleAttr = preview.getAttribute('style') || '';
    expect(styleAttr).toContain('linear-gradient');
    expect(styleAttr).toContain('135deg');
    expect(styleAttr).toContain('rgb(255, 107, 107)'); // #ff6b6b
    expect(styleAttr).toContain('rgb(78, 205, 196)');  // #4ecdc4
  });

  it('по клику на «Новый градиент» пересчитывает цвета и угол', () => {
    // Делаем Math.random предсказуемым: 0.5
    //   randomColor() → floor(0.5 * 0xffffff) = 0x7fffff → '#7fffff'
    //   angle       → floor(0.5 * 360)        = 180
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /новый градиент/i }));

    expect(screen.getByTestId('color-1').textContent).toBe('#7fffff');
    expect(screen.getByTestId('color-2').textContent).toBe('#7fffff');
    expect(screen.getByTestId('gradient-css').textContent).toBe(
      'linear-gradient(180deg, #7fffff, #7fffff)'
    );
  });
});