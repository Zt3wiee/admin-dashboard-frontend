export const isloggedIn = () => {
  return !!localStorage.getItem("token");
};


export const logout = (token)=>{
  localStorage.removeItem("token",token);
};

export const setAuth = (token) => {
  localStorage.setItem("token", token);
};