import { applyDecorators } from "@nestjs/common";

import { ApiProperty, type ApiPropertyOptions } from "@nestjs/swagger";
import { Expose, type ExposeOptions } from "class-transformer";
import { IsPositive, Max, Min } from "class-validator";

export function IsId() {
  return applyDecorators(
    ApiProperty({
      type: "integer",
    }),
    IsPositive(),
  );
}
