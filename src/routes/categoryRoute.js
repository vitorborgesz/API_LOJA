import controller from '../controllers/categoryController';

export default (app) => {
  app.post('/category/persist', controller.persist);
  app.post('/category/persist/:id', controller.persist);
  app.post('/category/destroy', controller.destroy);
  app.get('/category', controller.get);
  app.get('/category/:id', controller.get);
};
