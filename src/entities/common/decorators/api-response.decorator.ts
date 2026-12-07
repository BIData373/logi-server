import { applyDecorators, type Type } from "@nestjs/common";
import { ApiResponse as Response } from "@nestjs/swagger";
import { TransformPlainToInstance } from "class-transformer";

export function ApiResponse<T>(
  object: Type<T>,
  isArray: boolean = false,
  status: number = 200,
) {
  return applyDecorators(
    TransformPlainToInstance(object),
    Response({ type: object, isArray, status }),
  );
}
