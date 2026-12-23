import {
  Injectable,
  type CallHandler,
  type ExecutionContext as ExecutionContextInterceptor,
  type NestInterceptor,
} from "@nestjs/common";
import type { Observable } from "rxjs";

@Injectable()
export class AddUserToContext implements NestInterceptor {
  intercept(
    context: ExecutionContextInterceptor,
    next: CallHandler,
  ): Observable<unknown> {
    const req = context.switchToHttp().getRequest();
    if (req.user) {
      const user = req.user;
      if (req.body) req.body.context = { ...req.body.context, user };
      if (req.params) req.params.context = { ...req.params.context, user };
    }
    return next.handle();
  }
}
