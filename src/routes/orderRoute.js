import controller from '../controllers/orderController';

export default (app) => {
  app.post('/order/persist', controller.persist);
  app.post('/order/persist/:id', controller.persist);
  app.post('/order/destroy', controller.destroy);
  app.get('/order', controller.get);
  app.get('/order/:id', controller.get);
};
