import { useState,useEffect } from "react"
import {data} from "../utils/data.jsx"
import RestaurantCard from "./RestaurantCard.jsx"
import Shimmer from "./Shimmer.jsx"

const resObj = data?.data.cards[1].card.card.gridElements.infoWithStyle

const Body = () => {
    const [allRestaurants, setAllRestaurants] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        console.log("fetching data");
        fetchData();
    },[])

    const fetchData = async () =>{
        try{
            const data = await fetch("http://localhost:8080/api/v1/restaurants");
            const json = await data.json();

            setAllRestaurants(json)
            setFilteredRestaurants(json)
        }catch(error){
            console.error("failed to fetch restaurants ", error);
        }
    }

    return filteredRestaurants.length === 0 ? <Shimmer />  : (
        <div className="body">
            <div className="filter-container">
                <div className="filter">
                    <button className="filter-btn"
                    onClick={() => {
                        const topRated = allRestaurants.filter((r) => r.avgRating > 4.5);
                        setFilteredRestaurants(topRated)
                    }}>
                        Top Rated Restaurant
                    </button>
                </div>
                <div className="filter">
                    <button className="filter-btn"
                    onClick={() => {
                        setFilteredRestaurants(allRestaurants)
                    }}>
                        All Restaurant
                    </button>
                </div>
            </div>
            <div className="search">
                <input type="text" placeholder="Search for restaurants" value={searchText} onChange={(e) => {
                    setSearchText(e.target.value.toLowerCase());
                }}></input>
                <button className="search-btn"
                onClick={(e) => {
                    const filtered = allRestaurants.filter((restaurant) => {
                        return restaurant.name.toLowerCase().includes(searchText);
                    })
                    setFilteredRestaurants(filtered.length > 0 ? filtered : allRestaurants);
                }}
                >Search</button>
            </div>
            <div className="res-container">
                {filteredRestaurants.map((restaurant) => {
                    return(
                        <RestaurantCard resData={restaurant} key={restaurant.id} />
                    )
                })}
            </div>
        </div>
    )
}

export default Body;