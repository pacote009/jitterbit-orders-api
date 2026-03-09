const service = require("../services/orderService");

exports.createOrder = async (req, res, next) => {

 try {

  const order = await service.createOrder(req.body);

  res.status(201).json(order);

 } catch (error) {

  next(error);

 }

};

exports.getOrder = async (req, res) => {

 const order = await service.getOrder(req.params.id);

 if (!order) {

  return res.status(404).json({
   message: "Pedido não encontrado"
  });

 }

 res.json(order);

};

exports.listOrders = async (req, res) => {

 const orders = await service.listOrders();

 res.json(orders);

};

exports.deleteOrder = async (req, res) => {

 await service.deleteOrder(req.params.id);

 res.json({
  message: "Pedido removido"
 });

};