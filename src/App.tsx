import { useEffect, useLayoutEffect } from 'react';
import { Landscape } from './Landscape';
import { Portrait } from './Portrait';
import { useMediaQuery } from './scroll';

export default function App() {
  const landscape = useMediaQuery('(min-width: 1100px)');

  useLayoutEffect(() => {
    document.documentElement.dataset.layout = landscape ? 'landscape' : 'portrait';
  }, [landscape]);

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return landscape ? <Landscape /> : <Portrait />;
}
