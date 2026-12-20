import { useParams } from "react-router-dom";
import { IMG_URL, restaurantDetailsAPI } from "../utils/constants.jsx";
import useRestaurantMenu from "../utils/useRestaurantMenu.jsx";
const RestaurantMenu = () => {

  const { resId } = useParams();
  const restaurant = useRestaurantMenu(resId);

  return (
    <div className="restaurant-menu">
      <h1>{restaurant?.name}</h1>
      <img
        src={IMG_URL + restaurant?.cloudinaryImageId}
        alt={restaurant?.name}
        onError={(e) => {
          e.target.src =
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=508&h=320&fit=crop";
        }}
      />
      <h2>Menu</h2>
      <ul>
        {restaurant?.menu?.items.map((item) => (
            <li key={item.id}>{item.name + " => " + item.price + "$"}</li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantMenu;
