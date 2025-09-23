import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { MdOutlineDeleteOutline } from "react-icons/md";//delete
import toast from "react-hot-toast";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";


const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    description: "",
    price: "",
    image: ""
  });

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/products/${id}`);
        setFormData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:5000/products/${id}`, formData);
      navigate("/dashboard/Products")
    } catch (err) {
      console.error(err);
    }
  };







const handleClick = async () => {
  confirmAlert({
    title: "DELETE PRODUCT?",
    message: "Are you sure to delete this product?",
    buttons: [
      {
        label: "Yes",
        onClick: async () => {
          try {
            await axios.delete(`http://localhost:5000/products/${id}`);
            toast.success("Product removed");
            navigate("/dashboard/Products");
          } catch (error) {
            console.error(error);
          }
        },
      },
      {
        label: "No",
       
      },
    ],
  });
};









  return (
    <div className="grid grid-cols-2 p-2 h-screen justify-center ">

      <div className="grid grid-cols-1 grid-rows-2 border-[1px] overflow-auto scrollbar-hide ">
        <div className="grid grid-cols-2 ">
          <img src={formData.imagethree} alt="" className="h-full" />
          <div className="flex justify-center items-center p-3">
            <ul className="">
              <li className="font-semibold text-[16px]">{formData.description}</li>
              <li className="font-semibold text-[13px]">price: {formData.price} Rs.</li>
              {/* <li className="font-semibold text-[13px]"> Offer: {formData.offerprice?formData.offerprice:"nill"}</li> */}
              <li className="font-semibold text-[13px]"> product id: {formData.id}</li>
              <li className="font-semibold text-[13px]"> Category: {formData.category}</li>
              <li className="font-semibold text-[13px]"> For: {formData.gender}</li>
            </ul>
          </div>
        </div>
        <div className="grid grid-cols-2  ">
          <img src={formData.imagetwo} alt="" />
          <img src={formData.image} alt="" />

        </div>


      </div>

      <div className="flex flex-col p-4 justify-center items-center">
        <form onSubmit={handleSubmit} className=" m-3 p-4 bg-white shadow-md rounded-md text-[13px] w-full">
          <h1 className="text-xl font-semibold text-center mb-4">EDIT PRODUCT</h1>

          <div className="flex flex-col gap-2">

            <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">
              <label htmlFor="id" className="block text-[13px] font-semibold">ID:</label>
              <input
                id="id"
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
                className="w-full outline-none "
              />
            </div>
            


            <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">
              <label htmlFor="description" className="block  text-[12px] font-semibold">DESCRIPTION:</label>
              <input
                id="description"
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full outline-none "
              />
            </div>
            <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">
              <label htmlFor="category" className="block text-[13px] font-semibold">CATEGORY:</label>
              <input
                id="category"
                type="text"
                name="id"
                value={formData.category}
                onChange={handleChange}
                className="w-full outline-none "
              />
            </div>

            <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">
              <label htmlFor="gender" className="block text-[13px] font-semibold">FOR:</label>
              <input
                id="gender"
                type="text"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full outline-none "
              />
            </div>

            <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">
              <label htmlFor="price" className="block  text-[12px] font-semibold">PRICE:</label>
              <input
                id="price"
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full outline-none "
              />
            </div>

            

            <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">
              <label htmlFor="imageone" className="block  text-[12px] font-semibold">IMAGE:</label>
              <input
                id="imageone"
                type="text"
                name="imageone"
                value={formData.image}
                onChange={handleChange}
                className="w-full outline-none "
              />
            </div>


            <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">
              <label htmlFor="imagetwo" className="block  text-[12px] font-semibold">IMAGE:</label>
              <input
                id="imagetwo"
                type="text"
                name="imagetwo"
                value={formData.imagetwo}
                onChange={handleChange}
                className="w-full outline-none "
              />
            </div>

            <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">
              <label htmlFor="imagethree" className="block text-[13px] font-semibold">IMAGE:</label>
              <input
                id="imagethree"
                type="text"
                name="imagethree"
                value={formData.imagethree}
                onChange={handleChange}
                className="w-full outline-none "
              />
            </div>

            <button type="submit" className="bg-amber-400 text-black font-semibold hover:bg-amber-500 transition-all ease-in-out  cursor-pointer  px-4 py-2 rounded">
              SAVE CHANGES
            </button>



          <div className=" flex ">
<div className="flex hover:scale-[1.05]  transition-all ease-in-out duration-250  my-2">
  <button
    type="button"
    onClick={async () => {
      try {
        await axios.patch(`http://localhost:5000/products/${id}`, {
          stock: true,
        });
        setFormData((prev) => ({ ...prev, stock: true }));
        toast.success("Product marked as Available");
      } catch (error) {
        console.error(error);
      }
    }}
    className={` px-3 py-1 ${
      formData.stock === true
        ? "bg-green-500 cursor-pointer text-white  font-semibold text-[10px] border-r-0"
        : "bg-white cursor-pointer text-green-600 border-[1px] font-semibold text-[10px] border-r-0"
    }`}
  >
    AVAILABLE
  </button>

  <button
    type="button"
    onClick={async () => {
      try {
        await axios.patch(`http://localhost:5000/products/${id}`, {
          stock: false,
        });
        setFormData((prev) => ({ ...prev, stock: false }));
        toast.success("Product marked as StockOut");
      } catch (error) {
        console.error(error);
      }
    }}
    className={` px-3 py-1 ${
      formData.stock === false
        ? "bg-red-500 text-white cursor-pointer font-semibold text-[10px] border-l-0"
        : "bg-white text-red-600 border-[1px] cursor-pointer font-semibold text-[10px] border-l-0"
    }`}
  >
    STOCKOUT
  </button>
</div>

{/* `````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````` */}


        <div className="w-full flex p-1 justify-end items-center">
        <button 
        type="button"
        onClick={()=>handleClick()}
        className=" flex gap-1 hover:bg-red-500  p-1  px-2 hover:text-white text-black transition-all ease-in-out duration-250 cursor-pointer hover:scale-105 text-[13px] font-semibold border-black border-[1px]">
          <MdOutlineDeleteOutline size={16}/> DELETE PRODUCT</button>
          </div>

          {/* <button 
        onClick={()=>{
          try{
            axios.delete(`http://localhost:5000/products/${id}`)
            toast.success("product removed")
            navigate("/dashboard/Products")
          }
          catch(error){
            console.error(error)
          }
        }}
        className=" flex gap-1 hover:bg-red-500  p-1  px-2 hover:text-white text-black transition-all ease-in-out duration-250 cursor-pointer hover:scale-105 text-[13px] font-semibold border-black border-[1px]">
          <MdOutlineDeleteOutline size={16}/> DELETE PRODUCT</button> */}
        </div>
            
          </div>

        </form>




{/* `````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````` */}



        
      </div>
    </div>
  );
};
export default EditProduct