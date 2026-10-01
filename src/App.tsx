import { useEffect, useLayoutEffect } from 'react';
import { useIntroPhase } from './Intro';
import { Landscape } from './Landscape';
import { Portrait } from './Portrait';
import { useMediaQuery } from './scroll';

export default function App() {
  const landscape = useMediaQuery('(min-width: 1100px)');
  const introPhase = useIntroPhase();

  useLayoutEffect(() => {
    document.documentElement.dataset.layout = landscape ? 'landscape' : 'portrait';
  }, [landscape]);

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return landscape ? <Landscape introPhase={introPhase} /> : <Portrait introPhase={introPhase} />;
}
