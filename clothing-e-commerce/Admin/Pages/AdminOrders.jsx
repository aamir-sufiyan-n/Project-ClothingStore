import axios from "axios";
import React, { useEffect, useState } from "react";
import { GoChevronRight } from "react-icons/go";//arrow
import { GoChevronLeft } from "react-icons/go";//left arrow

const AdminOrders = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/users");
        setUsers(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);


   const[page,SetPage]=useState(1)

  const limit=3

const totalPages = Math.ceil(users.length / limit);
  const startIndex = (page - 1) * limit;
  const currentusers = users.slice(startIndex, startIndex + limit);

  return (
    <div className="">
      {currentusers
        .filter((user) => user.orders && user.orders.length > 0)
        .map((user) => (
          <div key={user.id} className="border rounded p-4 mb-6 h-full  ">
            <h2 className="font-bold text-lg">{user.name}</h2>
            <p className="text-sm text-gray-600">{user.email}</p>


            {user["user details"] && (
              <div className="mt-2 text-sm text-gray-700">
                <p>Address: {user["user details"].address}</p>
                <p>Payment: {user["user details"].payment}</p>

              </div>
            )}

            <h3 className="mt-3 font-semibold">Orders:</h3>
            <div className=" overflow-y-auto scrollbar-hide ">
              <ul className="ml-4  ">
                {user.orders.map((product) => (
                  <li key={product.id} className="mt-2">
                    <div className="grid items-center hover:scale-[1.01] rounded hover:bg-gray-200 transition-all  duration-250 ease-in-out p-1 px-5 gap-3 grid-cols-4  ">
                      <img
                        src={product.image}
                        alt={product.description}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div>
                        <p className="text-[13px] font-semibold">{product.description}</p>
                        <p className="text-[12px]">
                          Price: ₹{product.offerprice > 0 ? product.offerprice : product.price}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px]">Quantity: {product.quantity * product.quantity}</p>
                        <p className="text-[10px]">Date of Order: {product.date}</p>
                        <p className="text-[10px]">Time of Order: {product.time}</p>
                      </div>




                      {product.status!=="delivered"?(<div className="flex justify-center text-[12px]">
                        {/* Pending Button */}
                        <button
                          onClick={async () => {
                            try {
                              await axios.patch(`http://localhost:5000/users/${user.id}`, {
                                orders: user.orders.map((o) =>
                                  o.id === product.id ? { ...o, status: "pending" } : o
                                ),
                              });

                              // Update state
                              setUsers((prev) =>
                                prev.map((u) =>
                                  u.id === user.id
                                    ? {
                                      ...u,
                                      orders: u.orders.map((o) =>
                                        o.id === product.id ? { ...o, status: "pending" } : o
                                      ),
                                    }
                                    : u
                                )
                              );
                            } catch (error) {
                              console.error(error);
                            }
                          }}
                          className={` cursor-pointer rounded-full rounded-r-none px-2 p-[1px] ${product.status === "pending"
                              ? "bg-red-400 text-white  border-r-0"
                              : " border-r-0 bg-gray-200 text-red-600"
                            }`}
                        >
                          Pending
                        </button>

                        
                        <button
                          onClick={async () => {
                            try {
                              await axios.patch(`http://localhost:5000/users/${user.id}`, {
                                orders: user.orders.map((o) =>
                                  o.id === product.id ? { ...o, status: "shipped" } : o
                                ),
                              });

                              setUsers((prev) =>
                                prev.map((u) =>
                                  u.id === user.id
                                    ? {
                                      ...u,
                                      orders: u.orders.map((o) =>
                                        o.id === product.id ? { ...o, status: "shipped" } : o
                                      ),
                                    }
                                    : u
                                )
                              );
                            } catch (error) {
                              console.error(error);
                            }
                          }}
                          className={` cursor-pointer px-2 p-[1px] ${product.status === "shipped"
                              ? " bg-blue-600 text-white  border-l-0 border-r-0"
                              : " border-l-0 border-r-0 bg-gray-200 text-blue-700"
                            }`}
                        >
                          Shipped
                        </button>

                        {/* Delivered Button */}
                        <button
                          onClick={async () => {
                            try {
                              await axios.patch(`http://localhost:5000/users/${user.id}`, {
                                orders: user.orders.map((o) =>
                                  o.id === product.id ? { ...o, status: "delivered" } : o
                                ),
                              });

                              setUsers((prev) =>
                                prev.map((u) =>
                                  u.id === user.id
                                    ? {
                                      ...u,
                                      orders: u.orders.map((o) =>
                                        o.id === product.id ? { ...o, status: "delivered" } : o
                                      ),
                                    }
                                    : u
                                )
                              );
                            } catch (error) {
                              console.error(error);
                            }
                          }}
                          className={` cursor-pointer rounded-r-md px-2 p-[1px] ${product.status === "delivered"
                              ? "bg-green-600 text-white border-[1px] border-l-0"
                              : " bg-gray-200 text-green-700"
                            }`}
                        >
                          Delivered
                        </button>
                      </div>):(<div className="flex justify-center items-center">
                      <h1 className="bg-green-600 p-1 px-2 text-[10px] text-white font-semibold border-[1px] border-black ">DELIVERED!</h1>
                      </div>)}
                     


                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <div className="flex justify-center gap-2 mt-4">
                <button
                  disabled={page === 1}
                  onClick={() => SetPage(page - 1)}
                  className="p-3  hover:bg-gray-200 rounded-full transition-all ease-in-out duration-300"
                >
                  <GoChevronLeft/>
                </button>
                <span className='m-2'>
                  {page} 
                </span>
                <button
                  disabled={page === totalPages}
                  onClick={() => SetPage(page + 1)}
                  className="p-3  hover:bg-gray-200 rounded-full transition-all ease-in-out duration-300"
                >
                  <GoChevronRight/>
                </button>
              </div>
    </div>
  );
};

export default AdminOrders;
