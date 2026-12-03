import { applyDecorators } from "@nestjs/common";
import { ApiProperty, type ApiPropertyOptions } from "@nestjs/swagger";
import { Expose, type ExposeOptions } from "class-transformer";

type ExposePropertyOptions = ApiPropertyOptions & ExposeOptions;

export function ExposeProperty(options?: ExposePropertyOptions) {
  return applyDecorators(ApiProperty(options), Expose(options));
}
