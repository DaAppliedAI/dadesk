import {createRoot} from 'react-dom/client';
import {editors} from './collection.json';
import desk from '../../packages/editor-kit/src/assets/desk.svg';
import docs from '../../packages/editor-kit/src/assets/docs.svg';
import slides from '../../packages/editor-kit/src/assets/slides.svg';
import sheets from '../../packages/editor-kit/src/assets/sheets.svg';
import './desk.css';

const icons: Record<string,string> = {dadocs:docs,daslides:slides,dasheets:sheets};
function titleOf(item: (typeof editors)[number]) {
  try {
    const doc = JSON.parse(localStorage.getItem('da-preview/1/' + item.documentId) ?? 'null');
    if (doc?.id === item.documentId && typeof doc.title === 'string') return doc.title;
  } catch { /* Storage may be unavailable. The editor explains how to recover. */ }
  return item.sample;
}
const available = (document.body.dataset.available ?? '').split(' ');
createRoot(document.getElementById('app')!).render(<main>
  <header><img src={desk} width="36" height="36" alt="" />DaDesk <span>Developer edition</span></header>
  <h1>Open an example</h1>
  <p>Try an editor with a sample file. Changes stay in this browser.</p>
  <nav aria-label="Examples">{editors.map(item =>
    <a key={item.id} href={available.includes(item.id) ? '../' + item.id + '/index.html' : undefined}><img src={icons[item.id]} width="44" height="44" alt=""/>
      <div><strong>{titleOf(item)}</strong><small>{item.name} · {available.includes(item.id) ? item.kind : 'Build this editor to open it'}</small></div>
      <span aria-hidden="true">{available.includes(item.id) ? '›' : ''}</span></a>)}</nav>
</main>);
