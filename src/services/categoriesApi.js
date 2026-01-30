import api from "./api";

// Get all categories
export const getCategories = async () => {
    try {
        const res = await api.get("/categories");
        return res.data.data;
    }catch (err) {
        console.log("Error while calling getCategories API", err);
        return [];
    }
}

// Get category by ID
 export const getCategoryById = async (id) =>{
    try {
        const res = await api.get(`/categories/${id}`); 
        return res.data;
    }catch (err){
        console.log("Error while calling getCategoryById API", err);
        throw err;
    }   
}

// Create new category
export const createCategory = async (category) =>{
    try {
       const token = localStorage.getItem("token")
       const res = await api.post("/categories", category,{
          headers: {
           Authorization: `Bearer ${token}`,
           Accept: "application/json",
         },
       });
       return res.data;
    }catch (err){
       console.log("Error while calling createCategory API", err);
       throw err;
    }
}

// Update category  
export const updateCategory = async (id, data) =>{
    try {
        const token = localStorage.getItem("token")
        const res = await api.put(`/categories/${id}`, data,{
           headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        return res.data;
     }catch (err){
        console.log("Error while calling updateCategory API", err);
        throw err;
    }
}
 // Delete category
 export const deleteCetegory = async (id) =>{
    try {
        const token = localStorage.getItem("token")
        const res = await api.delete(`/categories/${id}`,{
            headers: {
                Authorization: `Bearer ${token}`,
                
            },
        });
        return res.data;
    }catch (err){
        console.log("Error while calling deleteCategory API", err);
        throw err;
    }
 }