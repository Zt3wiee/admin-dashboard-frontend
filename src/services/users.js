import api from "./api";

// Get all users
export const getUsers = async () => {
  try {
    const res = await api.get("/users");
    return res.data.users;
  } catch (err) {
    console.log("Error while calling getUsers API", err);
    return [];
  }
};

// Create a new user
export const createUser = async (userData) => {
     // FRONTEND validation 
    if (!userData.email.includes("@")) throw new Error("Invalid email");
    if (userData.password.length < 6) throw new Error("Password too short");
    
  try {
    const token = localStorage.getItem("token");
    const res = await api.post("/users", userData, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    return res.data;
  } catch (err) {
    console.log("Error while calling createUser API", err);
    throw err;
  }
};

//get user by ID
export const getUserById = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const res = await api.get(`/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });
    return res.data.user;
  } catch (err) {
    console.log("Error while calling getUserById API", err);
    throw err;
  }
}

// Delete a user
export const deleteUser = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const res = await api.delete(`/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });
    return res.data;
  }catch (err) {
    console.log("Error while calling deleteUser API", err);
    throw err;
  }
      }
