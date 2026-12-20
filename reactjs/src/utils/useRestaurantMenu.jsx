import { useEffect, useState } from "react";
import { restaurantDetailsAPI } from "../utils/constants.jsx";
const useRestaurantMenu = (resId) =>{

    const [resInfo,setResInfo] = useState(null);
    useEffect(() => {
        fetchData(resId);
    },[]);

    const fetchData = async(resId) => {
        const data = await fetch(restaurantDetailsAPI.replace("${resId}", resId));
        const json = await data.json();
        setResInfo(json);
    }

    return resInfo;
}

export default useRestaurantMenu;