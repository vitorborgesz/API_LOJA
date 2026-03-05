import userRoute from './userRoute.js';
import addressRoute from './addressRoute.js';
import categoryRoute from './categoryRoute.js';
import productRoute from './productRoute.js';
import paymentRoute from './paymentRoute.js';
import cupomRoute from './cupomRoute.js';
import orderRoute from './orderRoute.js';
import orderProductRoute from './orderProductRoute.js';
import loginRoute from './loginRoute.js';

function Routes(app) {
  userRoute(app);
  addressRoute(app);
  categoryRoute(app);
  productRoute(app);
  paymentRoute(app);
  cupomRoute(app);
  orderRoute(app);
  orderProductRoute(app);
  loginRoute(app);
}

export default Routes;