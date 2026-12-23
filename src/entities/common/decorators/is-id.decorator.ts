import { applyDecorators } from "@nestjs/common";

import { ApiProperty, type ApiPropertyOptions } from "@nestjs/swagger";
import { Expose, type ExposeOptions } from "class-transformer";
import { IsPositive, Max, Min, type ValidationOptions } from "class-validator";

export function IsId(validationOptions?: ValidationOptions) {
  return applyDecorators(
    ApiProperty({
      type: "integer",
    }),
    IsPositive(validationOptions),
  );
}
