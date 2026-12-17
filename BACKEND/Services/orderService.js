import order from "../Models/ordersModel.js";

export const getOrders = async (user) => {
  return await order.find({ user: user._id });
};
export const createOrder = async (body, user) => {
  
  return await order.create({ ...body, user: user._id });
};
