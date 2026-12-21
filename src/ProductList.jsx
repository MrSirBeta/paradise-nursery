import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCount, selectItems } from './CartSlice.jsx';
import images from './plantImages.js';

const groups = [
  { id: 'foliage', name: 'Tropical foliage', es: 'Follaje tropical' },
  { id: 'easy', name: 'Easy care', es: 'Fáciles de cuidar' },
  { id: 'succulents', name: 'Succulents', es: 'Suculentas' }
];

function plant(group, id, name, es, price, botanical, description, descriptionEs) {
  return { group, id, name, es, price, botanical, description, descriptionEs, image: images[id] };
}

export const plants = [
  plant('foliage', 'monstera', 'Monstera', 'Costilla de Adán', 34, 'Monstera deliciosa',
    'Broad, glossy leaves open into distinctive splits as the plant matures.',
    'Sus hojas anchas y brillantes se abren en cortes a medida que crece.'),
  plant('foliage', 'fig', 'Fiddle-leaf Fig', 'Ficus lira', 42, 'Ficus lyrata',
    'Upright stems carry bold, violin-shaped leaves with raised veins.',
    'Sus tallos erguidos sostienen grandes hojas en forma de violín.'),
  plant('foliage', 'ruby', 'Ruby Rubber Tree', 'Caucho rubí', 29, 'Ficus elastica Ruby',
    'Pink and cream markings frame each dark green leaf.',
    'Los bordes rosados y crema contrastan con el verde oscuro.'),
  plant('foliage', 'pilea', 'Chinese Money Plant', 'Planta china del dinero', 18, 'Pilea peperomioides',
    'Round, coin-like leaves balance on slender, arching stems.',
    'Sus hojas redondas como monedas se apoyan en tallos delgados.'),
  plant('foliage', 'orbifolia', 'Calathea Orbifolia', 'Calatea orbifolia', 28, 'Goeppertia orbifolia',
    'Soft silver stripes follow the curves of each rounded leaf.',
    'Franjas plateadas siguen la curva de cada hoja redondeada.'),
  plant('foliage', 'strelitzia', 'Bird of Paradise', 'Ave del paraíso', 46, 'Strelitzia nicolai',
    'Tall paddle-shaped leaves fan out above long stems.',
    'Hojas largas en forma de abanico para un rincón amplio.'),

  plant('easy', 'snake', 'Snake Plant', 'Lengua de suegra', 22, 'Dracaena trifasciata',
    'Yellow-edged leaves grow upright, ideal for a narrow spot.',
    'Sus hojas verticales con bordes amarillos ocupan poco espacio.'),
  plant('easy', 'zz', 'ZZ Plant', 'Zamioculca', 26, 'Zamioculcas zamiifolia',
    'Glossy leaflets line the sturdy, arching stems.',
    'Hojas verdes y brillantes se alinean sobre tallos arqueados.'),
  plant('easy', 'pothos', 'Golden Pothos', 'Potus dorado', 16, 'Epipremnum aureum',
    'Heart-shaped leaves trail over a shelf in shades of green and gold.',
    'Hojas en forma de corazón con tonos verdes y dorados que caen en cascada.'),
  plant('easy', 'spider', 'Spider Plant', 'Cinta', 14, 'Chlorophytum comosum',
    'Long striped leaves spill over the pot in soft arcs.',
    'Hojas largas y rayadas que se curvan sobre la maceta.'),
  plant('easy', 'peace', 'Peace Lily', 'Lirio de la paz', 24, 'Spathiphyllum',
    'Elegant white blooms rise above glossy green leaves.',
    'Flores blancas que se elevan sobre un follaje verde y brillante.'),
  plant('easy', 'aglaonema', 'Red Aglaonema', 'Aglaonema roja', 21, 'Aglaonema Siam Aurora',
    'A compact plant with a fine red outline on each mottled leaf.',
    'Planta compacta de hojas moteadas con un fino borde rojo.'),

  plant('succulents', 'aloe', 'Aloe Vera', 'Sábila', 15, 'Aloe vera',
    'Fleshy, pointed leaves grow in an open rosette.',
    'Hojas carnosas y puntiagudas que forman una roseta abierta.'),
  plant('succulents', 'echeveria', 'Echeveria', 'Echeveria', 12, 'Echeveria elegans',
    'A small blue-green rosette with a delicate pink rim.',
    'Una pequeña roseta verde azulada con un delicado borde rosa.'),
  plant('succulents', 'jade', 'Jade Plant', 'Árbol de jade', 20, 'Crassula ovata',
    'Plump oval leaves and woody branches give this plant a miniature tree shape.',
    'Sus ramas leñosas y hojas ovaladas recuerdan a un árbol en miniatura.'),
  plant('succulents', 'zebra', 'Zebra Haworthia', 'Planta cebra', 11, 'Haworthiopsis attenuata',
    'Raised white bands wrap around pointed green leaves.',
    'Bandas blancas en relieve rodean sus hojas verdes y puntiagudas.'),
  plant('succulents', 'pearls', 'String of Pearls', 'Planta rosario', 19, 'Curio rowleyanus',
    'Strands of round green beads cascade from the pot.',
    'Hileras de pequeñas esferas verdes cuelgan de la maceta.'),
  plant('succulents', 'kalanchoe', 'Flaming Katy', 'Kalanchoe', 17, 'Kalanchoe blossfeldiana',
    'Clusters of coral flowers sit above scalloped leaves.',
    'Racimos de flores coral sobre hojas de bordes ondulados.')
];

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const money = price => dollars.format(price);

const paths = {
  cart: 'M2 3h3l2.5 12h11l3-8H6M10 20a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0M19 20a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  check: 'M4 12l5 5L20 6',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  close: 'M6 6l12 12M18 6L6 18',
  trash: 'M3 6h18M9 6V3h6v3M5 6l1.5 15h11L19 6M10 10v7M14 10v7'
};

export function Icon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function Header({ page, es, changeLanguage, showAbout, resetPlants }) {
  const count = useSelector(selectCount);
  const current = target => page === target ? 'page' : undefined;
  return (
    <header className="site-header">
      <nav className="navbar" aria-label={es ? 'Navegación principal' : 'Main navigation'}>
        <a className="brand" href="#home">
          <svg viewBox="0 0 42 44" fill="currentColor" aria-hidden="true">
            <path d="M20 42C19 31 19 20 31 11c-6 7-8 12-8 18C35 26 40 15 39 2 28 4 15 12 18 27 14 17 7 16 1 16c1 13 7 19 16 20-2-6-5-9-9-13 7 3 10 10 10 19z"/>
          </svg>
          <span>Paradise Nursery</span>
        </a>
        <div className="nav-links">
          <a href="#home" aria-current={current('home')}>{es ? 'Inicio' : 'Home'}</a>
          <a href="#plants" onClick={resetPlants} aria-current={current('plants')}>{es ? 'Plantas' : 'Plants'}</a>
          <button onClick={showAbout}>{es ? 'Nosotros' : 'About us'}</button>
        </div>
        <div className="nav-actions">
          <button className="language" onClick={changeLanguage}
            aria-label={es ? 'Switch to English' : 'Cambiar a español'}>
            <span className={!es ? 'chosen' : ''}>EN</span>
            <span className={es ? 'chosen' : ''}>ES</span>
          </button>
          <a className="cart-link" href="#cart" aria-current={current('cart')}
            aria-label={(es ? 'Carrito, ' : 'Cart, ') + count}>
            <Icon name="cart" /><span>{es ? 'Carrito' : 'Cart'}</span>
            <b aria-live="polite">{count}</b>
          </a>
        </div>
      </nav>
    </header>
  );
}

function AddButton({ product, es }) {
  const dispatch = useDispatch();
  const added = useSelector(state => selectItems(state).some(item => item.id === product.id));
  return (
    <button className="primary add" disabled={added}
      onClick={() => dispatch(addItem(product))}>
      <Icon name={added ? 'check' : 'plus'} />
      {added ? (es ? 'En el carrito' : 'Added to Cart') : (es ? 'Agregar al carrito' : 'Add to Cart')}
    </button>
  );
}

export function PlantDetails({ plant, es }) {
  const name = es ? plant.es : plant.name;
  return (
    <article className="details">
      <img alt={name} src={plant.image} />
      <div>
        <h2 id="dialog-title">{name}</h2>
        <i>{plant.botanical}</i>
        <p>{es ? plant.descriptionEs : plant.description}</p>
        <strong>{money(plant.price)}</strong>
        <AddButton product={plant} es={es} />
      </div>
    </article>
  );
}

const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export default function ProductList({ es, category, setCategory, query, setQuery, view }) {
  const search = normalize(query.trim());
  const matching = plants.filter(plant =>
    (category === 'all' || category === plant.group) &&
    normalize([plant.name, plant.es, plant.botanical].join(' ')).includes(search)
  );
  const filters = [{ id: 'all', name: 'All plants', es: 'Todas' }, ...groups];
  return (
    <div className="container catalog">
      <div className="catalog-head">
        <h1>{es ? 'Nuestras plantas' : 'Our plants'}</h1>
        <label className="search">
          <Icon name="search" />
          <input type="search" aria-label={es ? 'Buscar plantas' : 'Search plants'}
            placeholder={es ? 'Buscar plantas' : 'Search plants'}
            value={query} onChange={e => setQuery(e.target.value)} />
        </label>
      </div>
      <div className="filters" role="group" aria-label={es ? 'Categoría' : 'Category'}>
        {filters.map(filter => (
          <button key={filter.id} aria-pressed={category === filter.id}
            onClick={() => setCategory(filter.id)}>{es ? filter.es : filter.name}</button>
        ))}
      </div>
      {!matching.length && (
        <div className="no-results">
          <p>{es ? 'No encontramos plantas con esos filtros.' : 'No plants match these filters.'}</p>
          <button className="continue" onClick={() => { setCategory('all'); setQuery(''); }}>
            {es ? 'Ver todas las plantas' : 'Show all plants'}
          </button>
        </div>
      )}
      {groups.map(group => {
        const collection = matching.filter(plant => plant.group === group.id);
        if (!collection.length) return null;
        return (
          <section className="collection" key={group.id}>
            <h2>{es ? group.es : group.name} <span>({collection.length})</span></h2>
            <div className="grid">
              {collection.map(plant => {
                const name = es ? plant.es : plant.name;
                return (
                  <article className="plant" key={plant.id}>
                    <button className="photo" onClick={() => view(plant)}
                      aria-label={(es ? 'Ver detalles de ' : 'View details for ') + name}>
                      <img width="512" height="512" loading="lazy" src={plant.image} alt={name} />
                    </button>
                    <div className="plant-title">
                      <h3><button onClick={() => view(plant)}>{name}</button></h3>
                      <strong>{money(plant.price)}</strong>
                    </div>
                    <p>{es ? plant.descriptionEs : plant.description}</p>
                    <AddButton product={plant} es={es} />
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
