import controller from '../controllers/userController.js';

export default (app) => {
  app.post('/user/persist', controller.persist);
  app.post('/user/persist/:id', controller.persist);
  app.post('/user/destroy', controller.destroy);
  app.get('/user', controller.get);
  app.get('/user/:id', controller.get);
};