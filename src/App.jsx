import React, { useEffect, useRef, useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList, { Header, Icon, PlantDetails, plants } from './ProductList.jsx';
import CartItem from './CartItem.jsx';

function readPage() {
  const page = window.location.hash.slice(1);
  return ['plants', 'cart'].includes(page) ? page : 'home';
}

function initialLanguage() {
  const preferred = navigator.language.startsWith('es');
  try {
    const saved = localStorage.getItem('paradise.language');
    return saved ? saved === 'es' : preferred;
  } catch {
    return preferred;
  }
}

function Dialog({ close, es, children }) {
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={close}
      onClick={e => { if (e.target === dialog.current) close(); }}>
      <div className="dialog-body">
        <button className="icon-button close" onClick={close} aria-label={es ? 'Cerrar' : 'Close'}>
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export default function App() {
  const [es, setEs] = useState(initialLanguage);
  const [page, setPage] = useState(readPage);
  const [modal, setModal] = useState(null);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const listPosition = useRef(0);
  const close = () => setModal(null);

  useEffect(() => {
    document.documentElement.lang = es ? 'es' : 'en';
    try { localStorage.setItem('paradise.language', es ? 'es' : 'en'); }
    catch { /* The selection still applies to this visit. */ }
  }, [es]);

  useEffect(() => {
    const navigate = () => {
      if (page === 'plants') listPosition.current = window.scrollY;
      setModal(null);
      setPage(readPage());
    };
    window.addEventListener('hashchange', navigate);
    window.history.scrollRestoration = 'manual';
    document.getElementById('main').focus({ preventScroll: true });
    window.scrollTo(0, page === 'plants' ? listPosition.current : 0);
    return () => window.removeEventListener('hashchange', navigate);
  }, [page]);

  function resetPlants() {
    setQuery('');
    setCategory('all');
    listPosition.current = 0;
    window.scrollTo(0, 0);
  }

  return (
    <>
      <a href="#main" className="skip" onClick={event => {
        event.preventDefault();
        document.getElementById('main').focus();
      }}>{es ? 'Saltar al contenido' : 'Skip to content'}</a>
      <Header page={page} es={es} changeLanguage={() => setEs(!es)}
        showAbout={() => setModal('about')} resetPlants={resetPlants} />
      <main id="main" tabIndex="-1">
        {page === 'home' && (
          <section className="hero">
            <div className="intro">
              <h1>Paradise <span>Nursery</span></h1>
              <p>{es
                ? 'Plantas de interior para cada rincón de tu hogar, desde pequeñas suculentas hasta exuberantes monsteras.'
                : 'Indoor plants for every corner of your home, from tiny succulents to sprawling monsteras.'}</p>
              <button className="primary start" onClick={() => {
                resetPlants();
                window.location.hash = 'plants';
              }}>{es ? 'Comenzar' : 'Get Started'}</button>
            </div>
            <button className="featured" onClick={() => setModal(plants[0])}>
              <Icon name="plus" /> Monstera deliciosa
            </button>
          </section>
        )}
        {page === 'plants' && (
          <ProductList es={es} category={category} setCategory={setCategory}
            query={query} setQuery={setQuery} view={setModal} />
        )}
        {page === 'cart' && <CartItem es={es} plants={plants} checkout={() => setModal('checkout')} />}
      </main>
      {modal && (
        <Dialog close={close} es={es}>
          {modal === 'about' ? <AboutUs es={es} /> : modal === 'checkout' ? (
            <div className="story">
              <h2 id="dialog-title">{es ? 'Próximamente' : 'Coming soon'}</h2>
              <p>{es ? 'El pago aún no está disponible. Tus plantas siguen en el carrito.'
                : 'Checkout is not available yet. Your plants are still in the cart.'}</p>
              <button className="primary" onClick={close}>{es ? 'Volver al carrito' : 'Back to cart'}</button>
            </div>
          ) : <PlantDetails plant={modal} es={es} />}
        </Dialog>
      )}
    </>
  );
}
