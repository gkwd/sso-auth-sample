import responseWrapper from '@middlewares/response';
import { router as authRoute } from '@modules/auth/auth.routes';
import oauthRoutes from '@modules/oauth/oauth.routes';
import { router as rolesRoute } from '@modules/roles/roles.routes';
import { router as userRolesRoute } from '@modules/user-roles/user-roles.routes';
import { router as usersRoute } from '@modules/users/users.routes';
import express from 'express';
import { errorHandler, notFoundHandler } from 'shared/errors/error-handlers';
import swaggerUI from 'swagger-ui-express';
import swaggerDocument from './swagger.json' assert { type: 'json' };

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(responseWrapper);

  app.use('/api/docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));
  app.use('/api/v1', authRoute);
  app.use('/api/v1', rolesRoute);
  app.use('/api/v1', userRolesRoute);
  app.use('/api/v1', usersRoute);
  app.use(oauthRoutes);

  // if (app.stack || (app._router && app._router.stack)) {
  //   console.log('asdasda');

  //   const stack = app.stack || (app._router && app._router.stack);
  //   stack.forEach((layer) => {
  //     if (layer.route) {
  //       if (Array.isArray(layer.route.stack)) {
  //         layer.route.stack.forEach((route) => {
  //           console.log(route.method, route.path);
  //         });
  //       }
  //     } else {
  //       console.log(layer.method, layer.path);
  //     }
  //   });
  // }

  app.use(notFoundHandler);
  app.use(errorHandler);
  // console.log(app._router);
  // console.log(app._router.stack);
  return app;
}
