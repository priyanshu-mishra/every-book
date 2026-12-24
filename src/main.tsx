import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'every-book';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="every-book">
    <h1 className="sr-only">Every book: A library of every possible page. Whatever you type is already in it.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/every-book">Code</a></nav>
    <Room />
  </main>,
);
