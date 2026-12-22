import { useMemo, useState } from 'react';
import styled, { createGlobalStyle, keyframes } from 'styled-components';
import Reveal from './components/Reveal';
import LazyImg from './components/LazyImg';
import { playPop } from './components/sound';
import { MENU, WHATSAPP, type Item } from './data/menu';
import heroImg from './data/img/hero';
import logoImg from './data/img/logo';

const Global = createGlobalStyle`
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Segoe UI', system-ui, -apple-system, Roboto, sans-serif;
    background: #fff7ea;
    color: #33130a;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
  img { max-width: 100%; }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
  }
`;

const fadeUp = keyframes`from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}`;
const breathe = keyframes`0%,100%{transform:scale(1.03)}50%{transform:scale(1.1)}`;
const breatheMirror = keyframes`0%,100%{transform:scale(1.1)}50%{transform:scale(1.03)}`;
const marquee = keyframes`from{transform:translateX(0)}to{transform:translateX(-50%)}`;
const shine = keyframes`from{transform:translateX(-130%) skewX(-18deg)}to{transform:translateX(230%) skewX(-18deg)}`;
const loaderOut = keyframes`to{opacity:0;visibility:hidden}`;
const glow = keyframes`0%,100%{box-shadow:0 12px 30px rgba(200,16,46,.38)}50%{box-shadow:0 12px 42px rgba(255,160,0,.55)}`;

const Loader = styled.div`
  position: fixed; inset: 0; z-index: 60; display: grid; place-items: center;
  background: #3a1408; animation: ${loaderOut} .7s ease .9s forwards;
  img { width: min(62vw, 260px); border-radius: 22px; background:#fff7ea; padding:10px; animation: ${fadeUp} .7s ease both; }
`;

const Header = styled.header`
  position: fixed; top: 0; left: 0; right: 0; z-index: 50;
  display: flex; align-items: center; gap: 10px; padding: 9px 16px;
  background: rgba(255,247,234,.85); backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(58,20,8,.12);
  img { width: 46px; height: 46px; border-radius: 10px; object-fit: contain; background:#fff; }
  strong { font-size: 15px; letter-spacing: .2px; }
  span { display: block; font-size: 11px; color: #8a5a3b; font-weight: 600; }
  button {
    margin-left: auto; border: 1px solid rgba(58,20,8,.2); background: rgba(255,255,255,.7);
    border-radius: 10px; padding: 8px 12px; font-weight: 700; font-size: 12px; cursor: pointer; color: #33130a;
  }
`;

const Hero = styled.section`
  position: relative; min-height: 100svh; display: flex; align-items: flex-end;
  overflow: hidden; background: #3a1408;
  .bg { position: absolute; inset: 0; }
  .bg img { width: 100%; height: 100%; object-fit: cover; animation: ${breathe} 14s ease-in-out infinite; }
  .shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(58,20,8,.18) 0%, rgba(58,20,8,.05) 38%, rgba(43,13,5,.88) 82%); }
  .inner { position: relative; z-index: 2; width: 100%; max-width: 1080px; margin: 0 auto; padding: 110px 20px 44px; color: #fff7ea; }
  .kicker {
    display: inline-block; background: rgba(255,212,0,.92); color: #3a1408; font-weight: 800;
    font-size: 12px; letter-spacing: .14em; text-transform: uppercase; padding: 7px 12px; border-radius: 8px;
    animation: ${fadeUp} .7s ease .15s both;
  }
  h1 {
    font-family: Georgia, 'Times New Roman', serif; font-size: clamp(38px, 9vw, 72px);
    line-height: 1.02; margin: 16px 0 12px; max-width: 12ch; text-wrap: balance;
    animation: ${fadeUp} .7s ease .3s both;
  }
  p.lead { font-size: clamp(16px, 4.4vw, 20px); line-height: 1.5; max-width: 34ch; color: #ffe9d2; animation: ${fadeUp} .7s ease .45s both; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 24px; animation: ${fadeUp} .7s ease .6s both; }
  .chip {
    background: rgba(255,247,234,.14); border: 1px solid rgba(255,247,234,.35);
    backdrop-filter: blur(10px); border-radius: 10px; padding: 8px 12px; font-size: 13px; font-weight: 700;
  }
  .ctas { display: flex; flex-wrap: wrap; gap: 12px; animation: ${fadeUp} .7s ease .75s both; }
`;

const Btn = styled.a<{ $ghost?: boolean }>`
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 15px 22px; border-radius: 12px; font-weight: 800; font-size: 15px; text-decoration: none;
  transition: transform .25s ease, box-shadow .25s ease;
  background: ${({ $ghost }) => ($ghost ? 'rgba(255,247,234,.14)' : '#c8102e')};
  color: ${({ $ghost }) => ($ghost ? '#fff7ea' : '#fff')};
  border: ${({ $ghost }) => ($ghost ? '1px solid rgba(255,247,234,.45)' : '0')};
  backdrop-filter: ${({ $ghost }) => ($ghost ? 'blur(10px)' : 'none')};
  animation: ${({ $ghost }) => ($ghost ? 'none' : glow)} 3.2s ease-in-out infinite;
  &:hover { transform: translateY(-2px); }
  &:active { transform: translateY(0) scale(.98); }
`;

const Marquee = styled.div`
  background: #c8102e; color: #fff; overflow: hidden; padding: 12px 0;
  .track { display: flex; gap: 44px; width: max-content; animation: ${marquee} 26s linear infinite; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; font-size: 13px; white-space: nowrap; }
`;

const Section = styled.section`
  max-width: 1080px; margin: 0 auto; padding: 64px 20px 8px;
  h2 { font-family: Georgia, serif; font-size: clamp(28px, 6.5vw, 44px); line-height: 1.1; margin-bottom: 10px; }
  .sub { color: #7c4a2d; line-height: 1.55; max-width: 52ch; margin-bottom: 28px; }
`;

const Grid = styled.div`
  display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 18px;
`;

const Card = styled.article`
  background: rgba(255,255,255,.72); border: 1px solid rgba(58,20,8,.1); border-radius: 20px;
  overflow: hidden; backdrop-filter: blur(10px);
  box-shadow: 0 18px 40px rgba(58,20,8,.12);
  transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease;
  &:hover { transform: translateY(-6px) rotateX(1.2deg); box-shadow: 0 26px 52px rgba(58,20,8,.2); }
  .photo { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #f3ddc2; }
  .photo::after {
    content: ''; position: absolute; top: 0; bottom: 0; width: 45%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
    transform: translateX(-130%) skewX(-18deg); pointer-events: none;
  }
  &:hover .photo::after { animation: ${shine} .9s ease; }
  .tag {
    position: absolute; top: 12px; left: 12px; z-index: 2; background: #ffd400; color: #3a1408;
    font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase;
    padding: 6px 10px; border-radius: 8px;
  }
  .body { padding: 18px; }
  h3 { font-size: 19px; margin-bottom: 7px; }
  p { color: #7c4a2d; line-height: 1.5; font-size: 14.5px; min-height: 66px; }
  .row { display: flex; align-items: center; justify-content: space-between; margin-top: 14px; gap: 10px; }
  .price { font-family: Georgia, serif; font-size: 26px; font-weight: 700; color: #a50d26; }
  .price small { font-size: 13px; color: #8a5a3b; font-family: inherit; }
  button {
    border: 0; background: #3a1408; color: #ffd400; font-weight: 800; font-size: 14px;
    padding: 12px 16px; border-radius: 11px; cursor: pointer; transition: transform .2s ease, background .2s ease;
  }
  button:hover { background: #c8102e; color: #fff; transform: translateY(-2px); }
  button:active { transform: scale(.97); }
`;

const Sunday = styled.section`
  max-width: 1080px; margin: 64px auto 0; padding: 0 20px;
  .panel {
    position: relative; overflow: hidden; border-radius: 26px; color: #fff7ea;
    background: #3a1408; box-shadow: 0 30px 60px rgba(58,20,8,.28);
  }
  .bg { position: absolute; inset: 0; opacity: .34; }
  .bg img { width: 100%; height: 100%; object-fit: cover; animation: ${breatheMirror} 16s ease-in-out infinite; }
  .inner { position: relative; z-index: 2; padding: clamp(28px, 6vw, 52px); background: linear-gradient(100deg, rgba(43,13,5,.88), rgba(43,13,5,.45)); }
  h2 { font-family: Georgia, serif; font-size: clamp(28px, 6.5vw, 44px); margin-bottom: 10px; }
  p { color: #ffe9d2; line-height: 1.55; max-width: 50ch; }
  .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin-top: 26px; }
  .step {
    background: rgba(255,247,234,.12); border: 1px solid rgba(255,247,234,.28);
    backdrop-filter: blur(12px); border-radius: 16px; padding: 18px;
  }
  .step b { display: block; font-family: Georgia, serif; font-size: 30px; color: #ffd400; margin-bottom: 6px; }
  .step strong { display: block; margin-bottom: 5px; }
  .step span { color: #ffe9d2; font-size: 14px; line-height: 1.5; }
  .cities { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
  .city { border: 1px solid rgba(255,212,0,.55); color: #ffd400; border-radius: 9px; padding: 7px 11px; font-weight: 700; font-size: 13px; }
`;

const Builder = styled.section`
  max-width: 1080px; margin: 0 auto; padding: 64px 20px 90px;
  h2 { font-family: Georgia, serif; font-size: clamp(28px, 6.5vw, 44px); margin-bottom: 10px; }
  .sub { color: #7c4a2d; line-height: 1.55; margin-bottom: 26px; max-width: 52ch; }
  .box {
    background: rgba(255,255,255,.78); border: 1px solid rgba(58,20,8,.1); border-radius: 22px;
    backdrop-filter: blur(12px); box-shadow: 0 22px 48px rgba(58,20,8,.14); padding: clamp(18px, 4vw, 30px);
  }
  .line { display: flex; align-items: center; gap: 12px; padding: 13px 0; border-bottom: 1px dashed rgba(58,20,8,.16); }
  .line:last-of-type { border-bottom: 0; }
  .info { flex: 1; min-width: 0; }
  .info strong { display: block; font-size: 15px; }
  .info span { color: #8a5a3b; font-size: 13px; font-weight: 700; }
  .qty { display: flex; align-items: center; gap: 10px; }
  .qty button {
    width: 38px; height: 38px; border-radius: 10px; border: 1px solid rgba(58,20,8,.2);
    background: #fff; font-size: 19px; font-weight: 800; cursor: pointer; color: #33130a;
    transition: transform .15s ease, background .15s ease;
  }
  .qty button:hover { background: #ffd400; }
  .qty button:active { transform: scale(.92); }
  .qty b { min-width: 22px; text-align: center; font-size: 17px; }
  .fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; margin-top: 22px; }
  label { font-size: 13px; font-weight: 800; color: #7c4a2d; display: grid; gap: 7px; }
  input, select {
    width: 100%; padding: 13px 14px; border-radius: 11px; border: 1px solid rgba(58,20,8,.22);
    background: #fff; font: inherit; font-size: 15px; color: #33130a;
  }
  input:focus, select:focus { outline: 2px solid #c8102e; outline-offset: 1px; }
  .total { display: flex; justify-content: space-between; align-items: baseline; margin: 24px 0 6px; font-weight: 800; }
  .total b { font-family: Georgia, serif; font-size: 32px; color: #a50d26; }
  .note { color: #8a5a3b; font-size: 13px; line-height: 1.5; margin-bottom: 20px; }
  .send {
    display: flex; justify-content: center; width: 100%; padding: 17px; border-radius: 13px;
    background: #1faa55; color: #fff; font-weight: 800; font-size: 16px; text-decoration: none;
    transition: transform .2s ease, filter .2s ease;
  }
  .send:hover { transform: translateY(-2px); filter: brightness(1.06); }
`;

const Footer = styled.footer`
  background: #3a1408; color: #ffe9d2; text-align: center; padding: 44px 20px 110px;
  img { width: min(52vw, 210px); border-radius: 18px; margin-bottom: 18px; background:#fff7ea; padding:10px; }
  p { line-height: 1.6; font-size: 14.5px; }
  strong { color: #ffd400; }
`;

const Float = styled.a`
  position: fixed; right: 16px; bottom: 16px; z-index: 55;
  background: #1faa55; color: #fff; font-weight: 800; text-decoration: none;
  padding: 15px 20px; border-radius: 13px; box-shadow: 0 16px 36px rgba(31,170,85,.45);
  transition: transform .2s ease;
  &:hover { transform: translateY(-3px); }
`;

export default function App() {
  const [sound, setSound] = useState(false);
  const [qty, setQty] = useState<Record<string, number>>({});
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [kind, setKind] = useState('Delivery');
  const [address, setAddress] = useState('');

  const priced = MENU;
  const total = useMemo(
    () => priced.reduce((sum, i) => sum + (qty[i.id] ?? 0) * (i.price ?? 0), 0),
    [qty, priced],
  );

  const bump = (item: Item, delta: number) => {
    setQty((q) => ({ ...q, [item.id]: Math.max(0, Math.min(99, (q[item.id] ?? 0) + delta)) }));
    if (delta > 0) playPop(sound);
  };

  const message = useMemo(() => {
    const lines = MENU.filter((i) => (qty[i.id] ?? 0) > 0).map(
      (i) => `${qty[i.id]}x ${i.name}${i.price !== null ? ` (${i.price} CHF)` : ''}`,
    );
    const parts = [
      'Olá, Nany! Quero fazer uma encomenda no Cantinho da Bahia.',
      lines.length ? lines.join('\n') : 'Pode me passar o cardápio e os preços?',
      total > 0 ? `Churros: ${total} CHF (demais itens a confirmar)` : '',
      name ? `Nome: ${name}` : '',
      `Tipo: ${kind}`,
      city ? `Cidade: ${city}` : '',
      address ? `Endereço: ${address}` : '',
    ].filter(Boolean);
    return encodeURIComponent(parts.join('\n'));
  }, [qty, total, name, city, kind, address]);

  return (
    <>
      <Global />
      <Loader aria-hidden="true"><img src={logoImg} alt="" /></Loader>
      <Header>
        <img src={logoImg} alt="Logo Cantinho da Bahia na Suíça" />
        <div>
          <strong>Cantinho da Bahia</strong>
          <span>Lausanne e região, Suíça</span>
        </div>
        <button type="button" onClick={() => setSound((s) => !s)} aria-pressed={sound}>
          {sound ? 'Som ligado' : 'Som desligado'}
        </button>
      </Header>

      <Hero>
        <div className="bg"><img src={heroImg} alt="Panela de moqueca baiana com camarão, peixe e tomate" /></div>
        <div className="shade" />
        <div className="inner">
          <span className="kicker">A baiana tem o molho</span>
          <h1>O sabor da Bahia na sua casa</h1>
          <p className="lead">
            Moqueca, bobó de camarão, acarajé e pastel de feira com tempero baiano de verdade,
            por delivery em Lausanne e região.
          </p>
          <div className="chips">
            <span className="chip">Moqueca de sexta</span>
            <span className="chip">Bobó de camarão</span>
            <span className="chip">Acarajé da Bahia</span>
            <span className="chip">Churros 3 CHF</span>
          </div>
          <div className="ctas">
            <Btn href="#pedido">Montar minha encomenda</Btn>
            <Btn $ghost href="#cardapio">Ver o cardápio</Btn>
          </div>
        </div>
      </Hero>

      <Marquee aria-hidden="true">
        <div className="track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>Moqueca · Bobó de camarão · Acarajé · Pastel de feira · Coxinha · Abará · Lausanne e região · A baiana tem o molho ·&nbsp;</span>
          ))}
        </div>
      </Marquee>

      <Section id="cardapio">
        <Reveal>
          <h2>Comida baiana de verdade, sem sair da Suíça</h2>
          <p className="sub">
            Do tabuleiro da baiana pra sua mesa: pratos típicos preparados pela Nany com o tempero
            que já conquistou a região. Escolha os seus e monte a encomenda.
          </p>
        </Reveal>
        <Grid>
          {MENU.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 110}>
              <Card>
                <div className="photo">
                  {item.tag && <span className="tag">{item.tag}</span>}
                  <LazyImg loader={item.img} alt={item.alt} />
                </div>
                <div className="body">
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <div className="row">
                    <span className="price">
                      {item.price !== null ? <>{item.price} CHF</> : <small>preço sob consulta</small>}
                    </span>
                    <button type="button" onClick={() => bump(item, 1)}>Adicionar</button>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </Grid>
      </Section>

      <Sunday>
        <Reveal>
          <div className="panel">
            <div className="bg"><img src={heroImg} alt="" aria-hidden="true" /></div>
            <div className="inner">
              <h2>Saudade do tempero baiano? Aqui não passa fome</h2>
              <p>
                A Nany prepara os pratos típicos da Bahia e entrega na sua casa em Lausanne e região.
                É só encomendar pelo WhatsApp e esperar o sabor chegar quentinho.
              </p>
              <div className="steps">
                <div className="step"><b>1</b><strong>Escolha seus pratos</strong><span>Moqueca, bobó, acarajé, pastel e muito mais do tabuleiro baiano.</span></div>
                <div className="step"><b>2</b><strong>Encomende no WhatsApp</strong><span>Monte a encomenda aqui e envie organizada, sem conversa longa.</span></div>
                <div className="step"><b>3</b><strong>Receba em casa</strong><span>Delivery ou reserva combinada direto com a Nany pelo WhatsApp.</span></div>
              </div>
              <div className="cities">
                {['Lausanne e região','Delivery','Reservas','Encomendas'].map((c) => <span className="city" key={c}>{c}</span>)}
              </div>
            </div>
          </div>
        </Reveal>
      </Sunday>

      <Builder id="pedido">
        <Reveal>
          <h2>Monte sua encomenda</h2>
          <p className="sub">Escolha as quantidades e envie tudo organizado pro WhatsApp da Nany. Ela confirma preços, prazo e entrega com você.</p>
        </Reveal>
        <Reveal delay={120}>
          <div className="box">
            {priced.map((item) => (
              <div className="line" key={item.id}>
                <div className="info">
                  <strong>{item.name}</strong>
                  <span>{item.price !== null ? `${item.price} CHF` : 'sob consulta'}</span>
                </div>
                <div className="qty">
                  <button type="button" aria-label={`Diminuir ${item.name}`} onClick={() => bump(item, -1)}>−</button>
                  <b>{qty[item.id] ?? 0}</b>
                  <button type="button" aria-label={`Aumentar ${item.name}`} onClick={() => bump(item, 1)}>+</button>
                </div>
              </div>
            ))}
            <div className="fields">
              <label>
                Seu nome
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Como a Nany te chama?" autoComplete="name" />
              </label>
              <label>
                Delivery ou reserva
                <select value={kind} onChange={(e) => setKind(e.target.value)}>
                  <option value="Delivery">Delivery</option>
                  <option value="Reserva">Reserva</option>
                </select>
              </label>
              <label>
                Sua cidade
                <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Lausanne e região" autoComplete="address-level2" />
              </label>
              <label>
                Endereço
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Rua e número" autoComplete="street-address" />
              </label>
            </div>
            <div className="total"><span>Churros no pedido</span><b>{total} CHF</b></div>
            <p className="note">Preços dos demais pratos, prazo e taxa de entrega a Nany confirma com você no WhatsApp, em francos.</p>
            <a className="send" href={`https://wa.me/${WHATSAPP}?text=${message}`} target="_blank" rel="noreferrer">
              Enviar encomenda no WhatsApp
            </a>
          </div>
        </Reveal>
      </Builder>

      <Footer>
        <img src={logoImg} alt="Logo Cantinho da Bahia na Suíça" loading="lazy" />
        <p><strong>Cantinho da Bahia</strong></p>
        <p>A baiana tem o molho.</p>
        <p>Comida baiana por delivery em Lausanne e região, Suíça.</p>
        <p>Delivery e reservas pelo WhatsApp +41 78 250 92 75.</p>
      </Footer>

      <Float href="#pedido">Encomendar</Float>
    </>
  );
}
