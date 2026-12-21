import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity, selectItems, selectCount, selectTotal } from './CartSlice.jsx';
import { Icon, money } from './ProductList.jsx';

export default function CartItem({ es, plants, checkout }) {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const count = useSelector(selectCount);
  const total = useSelector(selectTotal);
  const keepShopping = es ? 'Seguir comprando' : 'Continue Shopping';

  function changeQuantity(id, quantity) {
    if (quantity === 0) dispatch(removeItem(id));
    else dispatch(updateQuantity({ id, quantity }));
  }

  if (!items.length) {
    return (
      <section className="empty">
        <Icon name="cart" />
        <h1>{es ? 'Tu carrito está vacío' : 'Your cart is empty'}</h1>
        <a className="primary" href="#plants">{keepShopping}</a>
      </section>
    );
  }

  return (
    <section className="container cart">
      <h1>{es ? 'Tu carrito' : 'Shopping Cart'}</h1>
      <div className="cart-layout">
        <ul className="cart-list">
          {items.map(({ id, quantity, price }) => {
            const plant = plants.find(p => p.id === id);
            const name = es ? plant.es : plant.name;
            return (
              <li key={id} className="cart-line">
                <img src={plant.image} alt={name} width="126" height="126" />
                <div className="line-info">
                  <h2>{name}</h2>
                  <p>{money(price)} {es ? 'por unidad' : 'each'}</p>
                  <button className="remove" onClick={() => dispatch(removeItem(id))}
                    aria-label={(es ? 'Eliminar ' : 'Remove ') + name}>
                    <Icon name="trash" />{es ? 'Eliminar' : 'Remove'}
                  </button>
                </div>
                <div className="stepper" role="group" aria-label={name}>
                  <button onClick={() => changeQuantity(id, quantity - 1)}
                    aria-label={(es ? 'Disminuir ' : 'Decrease ') + name}><Icon name="minus" /></button>
                  <span>{quantity}</span>
                  <button onClick={() => changeQuantity(id, quantity + 1)}
                    aria-label={(es ? 'Aumentar ' : 'Increase ') + name}><Icon name="plus" /></button>
                </div>
                <strong className="line-total">{money(price * quantity)}</strong>
              </li>
            );
          })}
        </ul>
        <aside className="summary">
          <h2>{es ? 'Resumen del pedido' : 'Order summary'}</h2>
          <p>{es ? 'Plantas' : 'Plants'} <strong>{count}</strong></p>
          <p className="total" aria-live="polite">Total (USD) <strong>{money(total)}</strong></p>
          <button className="primary" onClick={checkout}>{es ? 'Pagar' : 'Checkout'}</button>
          <a href="#plants" className="continue">{keepShopping}</a>
        </aside>
      </div>
    </section>
  );
}
