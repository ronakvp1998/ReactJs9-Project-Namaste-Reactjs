import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard.jsx";
import Shimmer from "./Shimmer.jsx";
import { Link } from "react-router-dom";

const Body = () => {
  const [allRest, setAllRest] = useState([]);
  const [filterRes, setFilterRes] = useState([]);
  const [searchText, setSearchText] = useState([]);

  useEffect(() => {
    console.log("fetching data");
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await fetch("http://localhost:8080/api/v1/restaurants");
      const json = await data.json();
      setAllRest(json);
      setFilterRes(json);
    } catch (error) {
      console.error("Failed ", error);
    }
  };
  return filterRes.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter-container">
        <div className="filter">
          <button
            className="filter-btn"
            onClick={() => {
              const topRated = allRest.filter((r) => r?.avgRating > 4.5);
              setFilterRes(topRated);
            }}
          >
            Top Rated Restaurant
          </button>
        </div>
        <div>
          <button
            className="filter-btn"
            onClick={() => {
              setFilterRes(allRest);
            }}
          >
            All Restaurant
          </button>
        </div>
        <div className="search">
          <input
            type="text"
            placeholder="Search for restaurants"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value.toLowerCase());
            }}
          />
          <button
            className="search-btn"
            onClick={(e) => {
              const filtered = allRest.filter((r) => {
                return r.name.toLowerCase().includes(searchText);
              });
              setFilterRes(filtered.length > 0 ? filtered : allRest);
            }}
          >
            Search
          </button>
        </div>
      </div>
      <div className="res-container">
        {filterRes.map((restaurant) => {
          return (
            <Link key={restaurant.id} to={`/restaurant/${restaurant.id}`}>
              <RestaurantCard resData={restaurant} key={restaurant.id} />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Body;
