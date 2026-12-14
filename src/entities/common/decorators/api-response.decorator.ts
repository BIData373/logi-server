import { applyDecorators, HttpStatus, type Type } from "@nestjs/common";
import { ApiResponse as Response } from "@nestjs/swagger";
import { TransformPlainToInstance } from "class-transformer";
import { isArray } from "lodash";

export function ApiResponseDecorator<T>(
  object: Type<T> | [Type<T>],
  statusCode: HttpStatus = HttpStatus.ACCEPTED,
) {
  const isArray = Array.isArray(object);
  const model = isArray ? object[0] : object;
  return applyDecorators(
    TransformPlainToInstance(model),
    Response({ type: model, isArray, status: statusCode }),
  );
}
