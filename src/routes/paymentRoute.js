import controller from '../controllers/paymentController';

export default (app) => {
  app.post('/payment/persist', controller.persist);
  app.post('/payment/persist/:id', controller.persist);
  app.post('/payment/destroy', controller.destroy);
  app.get('/payment', controller.get);
  app.get('/payment/:id', controller.get);
};
