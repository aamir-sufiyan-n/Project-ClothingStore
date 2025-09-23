import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";

const AddProduct = () => {
  const initialValues = {
    description: "",
    price: "",
    image: "",
    imagetwo: "",
    imagethree: "",
    category: "",
    gender: "",
    offerprice: ""
  };

  const validationSchema = Yup.object({
    description: Yup.string()
      .min(3, "Description must be at least 3 characters")
      .required("Description is required"),
    price: Yup.number()
      .typeError("Price must be a number")
      .positive("Price must be positive")
      .required("Price is required"),
    offerprice: Yup.number()
      .typeError("Offer price must be a number")
      .positive("Offer price must be positive")
      .max(Yup.ref("price"), "Offer price cannot be greater than price")
      .nullable(),
    image: Yup.string().url("Must be a valid URL").required("Image URL is required"),
    imagetwo: Yup.string().url("Must be a valid URL").nullable(),
    imagethree: Yup.string().url("Must be a valid URL").nullable(),
    category: Yup.string().required("Category is required"),
    gender: Yup.string().required("Gender is required"),

  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      // const { id, ...payload } = values; 
      await axios.post("http://localhost:5000/products", values);
      toast.success("Product added successfully!");
      resetForm();
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("Failed to add product");
    }
  };


  return (
    <div className="h-screen w-full mt-10 p-6 bg-white border-[1px] shadow-lg">
      <h2 className="text-[15px] font-semibold text-center underline mb-5 ">ADD A NEW PRODUCT</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, values }) => (
          <div className="grid grid-cols-2 p-2 h-screen  justify-center gap-2 ">
            <div className=" overflow-y-clip ">
              <h1 className="text-center">PREVIEW</h1>
              <div className="grid grid-cols-1  border-[1px]  overflow-scroll scrollbar-hide ">
                <div className="grid grid-cols-2 h-90  ">
                  <img src={values.image || ""} alt="" className="h-full" />
                  <div className="flex justify-center items-center p-3">
                    <ul className="">
                      <li className="font-semibold text-[16px]">{values.description}</li>
                      <li className="font-semibold text-[13px]">price:{values.price} Rs.</li>
                      {/* <li className="font-semibold text-[13px]"> Offer: {formData.offerprice?formData.offerprice:"nill"}</li> */}
                      <li className="font-semibold text-[13px]"> product id:</li>
                      <li className="font-semibold text-[13px]"> Category:{values.category} </li>
                      <li className="font-semibold text-[13px]"> For:{values.gender}</li>
                    </ul>
                  </div>
                </div>
                {/* <div className="grid grid-cols-2  ">
                  <img src={values.imagetwo || ""} alt="" />
                  <img src={values.imagethree || ""} alt="" />
                </div> */}
                </div>
              </div>

            <Form className="flex flex-col gap-3">
              {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}

              <div className="flex flex-col">
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-[10px] "
                />
                <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">

                  <label htmlFor="description" className="block text-[13px] font-semibold">DESCRIPTION:</label>
                  <Field
                    type="text"
                    name="description"
                    placeholder="Product Description"
                    className="outline-none w-full"
                  />
                </div>
              </div>

              {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}

              <div className="flex flex-col">
                <ErrorMessage
                  name="price"
                  component="div"
                  className="text-red-500 text-[10px] "
                />
                <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">

                  <label htmlFor="price" className="block text-[13px] font-semibold">PRICE:</label>
                  <Field
                    type="number"
                    name="price"
                    placeholder="Product price"
                    className="outline-none w-full"
                  />
                </div>
              </div>

              {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}

              {/* <div className="flex flex-col">
                <ErrorMessage
                  name="offerPrice"
                  component="div"
                  className="text-red-500 text-[10px] "
                />
                <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">

                  <label htmlFor="offerPrice" className="block text-[13px] font-semibold">OFFER:</label>
                  <Field
                    type="number"
                    name="offerPrice"
                    placeholder="offer Price "
                    className="outline-none w-full"
                  />
                </div>
              </div> */}

              {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}

              <div className="flex flex-col">
                <ErrorMessage
                  name="image"
                  component="div"
                  className="text-red-500 text-[10px] "
                />
                <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">

                  <label htmlFor="image" className="block text-[13px] font-semibold">IMAGE:</label>
                  <Field
                    type="text"
                    name="image"
                    placeholder="Main image URL"
                    className="outline-none w-full"
                  />
                </div>
              </div>

              {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}

              <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">

                <label htmlFor="imagetwo" className="block text-[13px] font-semibold">IMAGE:</label>
                <Field
                  type="text"
                  name="imagetwo"
                  placeholder=" Second image URL (Optional)"
                  className="outline-none w-full"
                />
              </div>


              {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}
              <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">

                <label htmlFor="imagethree" className="block text-[13px] font-semibold">IMAGE:</label>
                <Field
                  type="text"
                  name="imagethree"
                  placeholder=" Third image URL (Optional)"
                  className="outline-none w-full"
                />
              </div>

              {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}

              <div className="flex flex-col">
                <ErrorMessage
                  name="category"
                  component="div"
                  className="text-red-500 text-[10px] "
                />
                <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">

                  <label htmlFor="category" className="block text-[13px] font-semibold">CATEGORY:</label>
                  <Field
                    type="text"
                    name="category"
                    placeholder="Category of Product"
                    className="outline-none w-full"
                  />
                </div>
              </div>

              {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}

              <div className="flex flex-col">
                <ErrorMessage
                  name="gender"
                  component="div"
                  className="text-red-500 text-[10px] "
                />
                <div className="flex gap-1 justify-between items-center  rounded-2xl bg-gray-100 hover:bg-gray-200 focus-within:shadow-md focus-within:bg-gray-200  p-1   px-2 ">

                  <label htmlFor="gender" className="block text-[13px] font-semibold">FOR:</label>
                  <Field
                    type="text"
                    name="gender"
                    placeholder="Gender..?"
                    className="outline-none w-full"
                  />
                </div>
              </div>



              {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-amber-400 text-black font-semibold hover:bg-amber-500 transition-all ease-in-out  cursor-pointer  px-4 py-2 rounded">
                {isSubmitting ? "Adding..." : "ADD PRODUCT"}
              </button>


            </Form>
          </div>
        )}
      </Formik>
    </div>

  );
};

export default AddProduct;
