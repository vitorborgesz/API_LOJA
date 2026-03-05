import controller from '../controllers/cupomController';

export default (app) => {
  app.post('/cupom/persist', controller.persist);
  app.post('/cupom/persist/:id', controller.persist);
  app.post('/cupom/destroy', controller.destroy);
  app.get('/cupom', controller.get);
  app.get('/cupom/:id', controller.get);
};
