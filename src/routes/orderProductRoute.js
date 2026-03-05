import controller from '../controllers/orderProductController';

export default (app) => {
  app.post('/orderProduct/persist', controller.persist);
  app.post('/orderProduct/persist/:id', controller.persist);
  app.post('/orderProduct/destroy', controller.destroy);
  app.get('/orderProduct', controller.get);
  app.get('/orderProduct/:id', controller.get);
};
