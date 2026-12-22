import { useEffect, useRef, useState, type ReactNode } from 'react';
import styled from 'styled-components';

/**
 * Reveal suave ao rolar, só com transform e opacity para manter a rolagem
 * leve no celular. Failsafe de 1,8s: mesmo se o observador nunca disparar,
 * a seção aparece. Nenhuma seção fica invisível no telemóvel da cliente.
 */
const Wrap = styled.div<{ $delay: number }>`
  opacity: 0;
  transform: translateY(26px);
  transition:
    opacity 0.7s ease ${({ $delay }) => $delay}ms,
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${({ $delay }) => $delay}ms;
  will-change: opacity, transform;
  &.rv-on {
    opacity: 1;
    transform: none;
  }
  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    transition: none;
  }
`;

export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const failsafe = window.setTimeout(() => setOn(true), 1800);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
          window.clearTimeout(failsafe);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return (
    <Wrap ref={ref} $delay={delay} className={`${on ? 'rv-on' : ''} ${className ?? ''}`}>
      {children}
    </Wrap>
  );
}
