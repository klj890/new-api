/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/

/**
 * Hero background "magic rings" — pure-CSS implementation of the
 * theriseunion.com WebGL ring shader. Five concentric radial gradients
 * with a slow drift animation. Respects prefers-reduced-motion.
 */
export function MagicRingsBg() {
  return (
    <div
      aria-hidden
      className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'
    >
      <div
        className='magic-rings-layer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'
        style={{
          width: 'min(160vh, 1600px)',
          height: 'min(160vh, 1600px)',
        }}
      />
      <style>{`
        .magic-rings-layer {
          background:
            radial-gradient(circle at 50% 50%, rgba(43, 127, 255, 0.42) 0%, transparent 12%),
            radial-gradient(circle at 50% 50%, rgba(43, 127, 255, 0.28) 14%, transparent 26%),
            radial-gradient(circle at 50% 50%, rgba(89, 157, 255, 0.22) 28%, transparent 40%),
            radial-gradient(circle at 50% 50%, rgba(142, 191, 255, 0.18) 42%, transparent 56%),
            radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.10) 58%, transparent 78%);
          filter: blur(2px);
          animation: magic-rings-breathe 14s ease-in-out infinite;
          opacity: 0.85;
          mix-blend-mode: screen;
        }
        @keyframes magic-rings-breathe {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.7;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.08);
            opacity: 0.95;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .magic-rings-layer {
            animation: none;
          }
        }
      `}</style>
    </div>
  )
}
