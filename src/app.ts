import { router as authRoute } from '@modules/auth/auth.routes';
import { router as rolesRoute } from '@modules/roles/roles.routes';
import { router as userRolesRoute } from '@modules/user-roles/user-roles.routes';
import { router as usersRoute } from '@modules/users/users.routes';
import express from 'express';
import { errorHandler, notFoundHandler } from 'shared/errors/error-handlers';

// function printRegisteredRoutes(routerStack, parentPath = '') {
//   routerStack.forEach((middleware) => {
//     if (middleware.route) {
//       console.debug(
//         middleware.route.stack[0].method.toUpperCase(),
//         `${parentPath}${middleware.route.path}`,
//       );
//     } else if (middleware.name === 'router') {
//       printRegisteredRoutes(
//         middleware.handle.stack,
//         `${parentPath}${middleware.path}`,
//       );
//     }
//   });
// }

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use('/api/v1', authRoute);
  app.use('/api/v1', rolesRoute);
  app.use('/api/v1', userRolesRoute);
  app.use('/api/v1', usersRoute);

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
