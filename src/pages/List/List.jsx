import React, {useState, useEffect} from 'react'
import './List.css';
import axios from "axios";
import {toast} from "react-toastify";
// import { food_list } from '../../../../frontend/src/assets/assets'; 
import { food_list } from '../../assets/assets';

const List = ({url}) => {
 
  const [list, setList] = useState([]);

  const removeFood = async(foodId) => {
    // For static data, filter out the item locally
    setList(prevList => prevList.filter(item => item._id !== foodId));
    toast.success("Food item removed from view");
  }

  useEffect(()=>{
    // Set the static food list instead of fetching from API
    setList(food_list);
  },[]);

  return (
    <div className="list add flex-col">
      <p className="list-title">All Foods List</p>
      <div className="list-table">
        <div className="list-table-format title">
           <b>Image</b>
           <b>Name</b>
           <b>Category</b>
           <b>Price</b>
           <b>Action</b>
        </div>
        {list.map((item,index)=>{
           return (
            <div key={index} className="list-table-format">
              <img src={item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>${item.price}</p>
              <p onClick={()=>removeFood(item._id)} className="cursor">X</p>
            </div>
           )
        })}
      </div>
    </div>
  )
}

export default List