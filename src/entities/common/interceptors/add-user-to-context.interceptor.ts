import {
  Injectable,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from "@nestjs/common";
import type { Observable } from "rxjs";

@Injectable()
export class addUserToContext implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    if (req.user) {
      const user = { user: req.user };
      if (req.body) req.body.context = user;
      if (req.params) req.params.context = user;
      if (req.query) req.query.context = user;
    }
    return next.handle();
  }
}
