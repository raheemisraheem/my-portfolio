'use client';

import Image from 'next/image';
import {useEffect, useRef, useState} from 'react';
import {SECTIONS} from './data';

export function Magic() {
  const [light, setLight] = useState(true);

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    const nextLight = stored !== 'dark';
    setLight(nextLight);
    document.documentElement.dataset.theme = nextLight ? 'light' : 'dark';
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
  }, [light]);

  const applyTheme = (nextLight: boolean) => {
    setLight(nextLight);
    window.localStorage.setItem('theme', nextLight ? 'light' : 'dark');
  };

  useEffect(() => {
    let keys = '';
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test((e.target as HTMLElement)?.tagName)) return;
      keys = (keys + e.key.toLowerCase()).slice(-5);
      if (keys.endsWith('lumos')) applyTheme(true);
      if (keys.endsWith('nox')) applyTheme(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  useEffect(() => {
    const mq = matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
    if (!mq.matches) return;
    let last = 0;
    const move = (e: PointerEvent) => {
      if (performance.now() - last < 45) return;
      last = performance.now();
      const s = document.createElement('span');
      s.className = 'magic-spark';
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      document.body.append(s);
      setTimeout(() => s.remove(), 650);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <button
      className="theme-switch"
      type="button"
      aria-pressed={!light}
      aria-label={light ? 'Switch to Nox dark theme' : 'Switch to Lumos light theme'}
      onClick={() => applyTheme(!light)}
    >
      {light ? '☾ Nox' : '✦ Lumos'}
    </button>
  );
}

export function Brand({name, slug}: {name: string; slug: string}) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="brand-icon" title={name}>
      {failed ? (
        <span aria-hidden="true">{name.slice(0, 2)}</span>
      ) : (
        // Remote brand marks and a local SVG fallback; next/image is unnecessary for 20px icons.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          src={slug === 'linkedin' ? '/linkedin.svg' : `https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/${slug}.svg`}
          onError={() => setFailed(true)}
        />
      )}
      <span>{name}</span>
    </span>
  );
}

export function Tabs() {
  const [current, setCurrent] = useState<(typeof SECTIONS)[number]>('work');

  useEffect(() => {
    const update = () => {
      let active: (typeof SECTIONS)[number] = 'work';
      for (const id of SECTIONS) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.45) active = id;
      }
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 8) active = 'contact';
      setCurrent(active);
    };
    update();
    window.addEventListener('scroll', update, {passive: true});
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <nav aria-label="Footer navigation" className="tabs">
      <span
        aria-hidden="true"
        className="tab-slider"
        style={{transform: `translateX(${SECTIONS.indexOf(current) * 100}%)`}}
      />
      {SECTIONS.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => setCurrent(id)}
          aria-current={current === id ? 'location' : undefined}
          className={current === id ? 'selected' : ''}
        >
          {id === 'communities' ? 'community' : id === 'skills' ? 'stack' : id}
        </a>
      ))}
    </nav>
  );
}

export function Gallery({photos}: {photos: {src: string; alt: string}[]}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);

  return (
    <>
      <div className="photo-gallery">
        {photos.map((photo, i) => (
          <button
            type="button"
            key={photo.src}
            onClick={() => {
              setSelected(i);
              dialog.current?.showModal();
            }}
            aria-label={`Enlarge ${photo.alt}`}
          >
            <Image src={photo.src} alt={photo.alt} width={640} height={480} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="photo-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="photo-view">
          <button type="button" className="photo-close" onClick={() => dialog.current?.close()} autoFocus aria-label="Close photo">
            ×
          </button>
          <Image src={photos[selected].src} alt={photos[selected].alt} width={1200} height={800} />
          <p>{photos[selected].alt}</p>
          <div className="photo-controls">
            <button type="button" onClick={() => setSelected((selected + photos.length - 1) % photos.length)}>
              ← Previous
            </button>
            <span>
              {selected + 1} / {photos.length}
            </span>
            <button type="button" onClick={() => setSelected((selected + 1) % photos.length)}>
              Next →
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
