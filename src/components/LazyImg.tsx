import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const Img = styled.img<{ $loaded: boolean }>`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: ${({ $loaded }) => ($loaded ? 1 : 0)};
  transform: scale(${({ $loaded }) => ($loaded ? 1 : 1.04)});
  transition:
    opacity 0.6s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
`;

/**
 * Foto real em módulo separado, carregada só quando se aproxima da tela.
 * O bundle inicial fica leve e a rolagem não trava no celular.
 */
export default function LazyImg({
  loader,
  alt,
}: {
  loader: () => Promise<{ default: string }>;
  alt: string;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [src, setSrc] = useState<string>('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!src) return;
    const t = window.setTimeout(() => setLoaded(true), 700);
    return () => window.clearTimeout(t);
  }, [src]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const load = () => {
      loader().then((m) => {
        if (alive) setSrc(m.default);
      });
    };
    const failsafe = window.setTimeout(load, 1800);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          load();
          io.disconnect();
          window.clearTimeout(failsafe);
        }
      },
      { rootMargin: '420px 0px' },
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
      window.clearTimeout(failsafe);
    };
  }, [loader]);

  return (
    <Img
      ref={ref}
      src={src || undefined}
      alt={alt}
      loading="eager"
      decoding="async"
      $loaded={loaded && !!src}
      onLoad={() => setLoaded(true)}
    />
  );
}
