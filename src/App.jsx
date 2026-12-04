import { useState } from 'react';

// Случайный цвет в формате #rrggbb, например #3fa2c1
function randomColor() {
  const value = Math.floor(Math.random() * 0xffffff);
  return `#${value.toString(16).padStart(6, '0')}`;
}

// Всё приложение — один визуальный компонент.
// data-testid-атрибуты оставлены специально: по ним удобно искать
// элементы в тестах.
export default function App() {
  const [color1, setColor1] = useState('#ff6b6b');
  const [color2, setColor2] = useState('#4ecdc4');
  const [angle, setAngle] = useState(135);

  const gradient = `linear-gradient(${angle}deg, ${color1}, ${color2})`;

  function regenerate() {
    setColor1(randomColor());
    setColor2(randomColor());
    setAngle(Math.floor(Math.random() * 360));
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: gradient,
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.92)',
          borderRadius: 16,
          padding: '32px 40px',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          maxWidth: 480,
        }}
      >
        <h1 style={{ marginTop: 0 }}>Генератор градиентов</h1>

        {/* превью градиента */}
        <div
          data-testid="preview"
          style={{ height: 120, borderRadius: 12, background: gradient, marginBottom: 16 }}
        />

        {/* готовый CSS, который можно скопировать в свой проект */}
        <code
          data-testid="gradient-css"
          style={{
            display: 'block',
            background: '#f1f1f1',
            padding: '8px 12px',
            borderRadius: 8,
            marginBottom: 12,
            wordBreak: 'break-all',
          }}
        >
          {gradient}
        </code>

        <p style={{ color: '#555' }}>
          <span data-testid="color-1">{color1}</span>
          {' + '}
          <span data-testid="color-2">{color2}</span>
        </p>

        <button
          onClick={regenerate}
          style={{
            fontSize: 18,
            padding: '10px 24px',
            border: 'none',
            borderRadius: 10,
            cursor: 'pointer',
            color: '#fff',
            background: '#333',
          }}
        >
          Новый градиент
        </button>
      </div>
    </main>
  );
}
