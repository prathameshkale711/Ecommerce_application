import axios from "axios";

const backendUrl = "http://localhost:5000";

// USER
const getUserDetails = async (token) => {
  const res = await axios.get(`${backendUrl}/api/users/user`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// AUTH
const Login = async (loginData) => {
  const res = await axios.post(`${backendUrl}/api/auth/login`, loginData);
  return res.data;
};

// const Register = async (registerData) => {
//   const res = await axios.post(`${backendUrl}/api/auth/register`, registerData);
//   return res.data;
// };
const Register = async (registerData) => {
  try {
    console.log("Register data sending 👉", registerData);

    const res = await axios.post(
      `${backendUrl}/api/auth/register`,
      registerData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return res.data;
  } catch (err) {
    console.log(
      "REGISTER ERROR 👉",
      err.response?.data || err.message
    );
    return null;
  }
};


// PRODUCTS
const createProduct = async (productData, token) => {
  try {
    const res = await axios.post(
      `${backendUrl}/api/products/create`,
      productData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return res.data;
  } catch (err) {
    console.log("CREATE PRODUCT ERROR 👉", err.response?.data || err.message);
    return null;
  }
};

const getAllProducts = async (token) => {
  const res = await axios.get(`${backendUrl}/api/products/products`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export {
  getUserDetails,
  Login,
  Register,
  createProduct,
  getAllProducts,
};
