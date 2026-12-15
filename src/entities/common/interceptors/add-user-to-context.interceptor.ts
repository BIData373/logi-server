import { type ClassConstructor } from "class-transformer";
import { DtoToAdd, RequestTarget } from "../functions/transform";
import { UserDto } from "../../user/dto/response/user.dto";
import { Injectable, type CallHandler, type ExecutionContext, type NestInterceptor } from "@nestjs/common";
import type { Observable } from "rxjs";

const fields: RequestTarget[] = ["params", "query", "body"];

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req:Request=context.switchToHttp().getRequest()
    req.
  }
}