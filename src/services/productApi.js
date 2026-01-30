import api from "./api";

// GET all products
export const getProducts = async () => {
  try {
    const res = await api.get("/products");
    // use res.data.product to get products array data in object
    return res.data.data;
  } catch (err) {
    console.log("Error while calling getProducts API", err);
    return [];
  }
};


// CREATE product
export const createProduct = async (data) => {
  try {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", parseFloat(data.price));
    formData.append("quantity", parseInt(data.quantity));
    formData.append("category_id", data.category_id);

    if (data.image) {
      formData.append("image", data.image);
    } else {
      formData.append("image", "");
    }

    // Get the token from localStorage (or wherever you saved it after login)
    const token = localStorage.getItem("token");
    console.log("TOKEN =", token);


    const res = await api.post("/products", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        // "Content-Type": "multipart/form-data",
        Accept: "application/json",
      },
    });

    return res.data;
  } catch (err) {
  

    console.error(err.response?.data || err.message);
    throw err;
  }
};


// UPDATE product
export const updateProduct = async (id, data)=>{
  try {
     const token = localStorage.getItem("token"); 
    const res = await api.put(`/products/${id}`, data,{
       headers: {
        Authorization: `Bearer ${token}`,
        // "Content-Type": "multipart/form-data",
        Accept: "application/json",
      },
    });

    return res.data;
  }catch (err){
    console.log("Error while calling updateProduct API", err);
    throw err;
  }
}

//Delete product
export const deleteProduct = async (id)=>{
  try {
     const token = localStorage.getItem("token"); 
    const res = await api.delete(`/products/${id}`,{
       headers: {
        Authorization: `Bearer ${token}`,
    }});
    return res.data;
  }catch (err){
    console.log("Error while calling deleteProduct API", err);
    throw err;
  }

}
