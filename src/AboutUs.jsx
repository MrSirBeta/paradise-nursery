import React from 'react';

export default function AboutUs({ es }) {
  return (
    <div className="story">
      <h2 id="dialog-title">{es ? 'Sobre el vivero' : 'About us'}</h2>
      {es ? (
        <>
          <p>Paradise Nursery es un vivero en línea especializado en plantas de interior.
            Seleccionamos cada variedad pensando en el lugar que puede ocupar en tu casa.</p>
          <p>Una repisa con espacio para una suculenta, una ventana para un potus colgante
            o un rincón amplio para una monstera. Nuestra colección reúne plantas para
            esos espacios y para quienes apenas empiezan a cultivar.</p>
        </>
      ) : (
        <>
          <p>Paradise Nursery is an online shop for indoor plants. We choose each variety
            with a particular spot in your home in mind.</p>
          <p>A narrow shelf might fit a single rosette. A trailing pothos can frame a window.
            A bigger corner leaves room for a monstera to spread. We bring those plants
            together in one collection, with easy-care options for first-time growers.</p>
        </>
      )}
    </div>
  );
}
