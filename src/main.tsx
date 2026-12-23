import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'every-book';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="every-book">
    <h1 className="sr-only">Every book</h1>
    <Room />
  </main>,
);
