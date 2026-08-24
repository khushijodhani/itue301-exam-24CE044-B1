import React from 'react';

const RestaurantCard = ({ name, cuisine, rating, isOpen }) => {
  return (
    <div className="restaurant-card">
      <h3>{name}</h3>
      <p>Cuisine: {cuisine}</p>
      {rating && <p>Rating: {rating} / 5</p>}
      <p className={isOpen ? 'status-open' : 'status-closed'}>
        {isOpen ? 'Open Now' : 'Closed'}
      </p>
    </div>
  );
};

export default RestaurantCard;
