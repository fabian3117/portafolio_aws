import React from 'react';
import { Pacifico } from 'next/font/google';

// Configuramos la fuente para que Next.js la optimice
const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  display: 'swap'
});

const NeonLogo = () => {
  return (
    <div className="neon-container">
      <svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg">
        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" className={`${pacifico.className} neon-text`}>
          Federico
        </text>
      </svg>

      <style jsx>{`
        .neon-container {
          background-color: #050505;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
          border-radius: 12px;
          width: 100%;
        }

        .neon-text {
          font-size: 80px;
          fill: transparent;
          stroke: #0fa;
          stroke-width: 2;
          paint-order: stroke;
          animation:
            neon-glow 2s ease-in-out infinite alternate,
            flicker 4s infinite;
        }

        @keyframes neon-glow {
          0% {
            filter: drop-shadow(0 0 2px #fff) drop-shadow(0 0 5px #0fa) drop-shadow(0 0 15px #0fa);
            stroke: #0fa;
          }
          100% {
            filter: drop-shadow(0 0 5px #fff) drop-shadow(0 0 20px #f0f) drop-shadow(0 0 40px #f0f);
            stroke: #f0f;
          }
        }

        @keyframes flicker {
          0%,
          19%,
          21%,
          23%,
          25%,
          54%,
          56%,
          100% {
            opacity: 1;
          }
          20%,
          24%,
          55% {
            opacity: 0.6;
            stroke-width: 1.5;
          }
        }
      `}</style>
    </div>
  );
};

export default NeonLogo;
