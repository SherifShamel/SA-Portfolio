import { HttpInterceptorFn } from '@angular/common/http';

export const xMasterKeyInterceptor: HttpInterceptorFn = (req, next) => {
  req = req.clone({
    setHeaders: {
      'X-Master-Key': '$2a$10$qIHW.uBjT202MQY9ParQ3uy9HibyOY/o5K/J9ROIp1LXAsAeIL1TG',
      accept: 'application/json',
    },
  });

  return next(req);
};
