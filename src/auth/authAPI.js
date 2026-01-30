import api from "../services/api";

// export const Login = async (data) => {
//   const res = await api.post("/login", data);
//   // localStorage.setItem("token",res.data.token);
//   console.log("RES DATA =", res.data.token);
//   localStorage.setItem("token", res.data.token);

//   return res.data;
// };

export const Login = async (data) => {
  const res = await api.post("/login", data);

  console.log("RES DATA =", res.data.token);
  console.log("FULL RESPONSE =", res);
  
  console.log("TOKEN =", res.data.token);

  localStorage.setItem("token", res.data.token);
  localStorage.setItem("user", JSON.stringify(res.data.user));

  return res.data;
};

