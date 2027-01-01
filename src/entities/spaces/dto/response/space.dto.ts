import { Exclude, Type } from "class-transformer";
import { ExposeProperty } from "../../../common/decorators/expose-property.decorator.js";
import { MetaFieldsDto } from "../../../common/dto/response/meta-fields.dto.js";
import { ImageDto } from "../../../images/dto/response/image.dto.js";
import { UserDto } from "../../../user/dto/response/user.dto.js";
import { InventoryDto } from "../../../inventories/dto/response/inventory.dto.js";
import { OrderDto } from "../../../order/dto/response/order.dto.js";
import { PermissionDto } from "../../../permissions/dto/response/permission.dto.js";

@Exclude()
export class SpaceDto extends MetaFieldsDto {
  @ExposeProperty()
  id: number;

  @ExposeProperty()
  name: string;

  @ExposeProperty()
  urlName: string;

  @ExposeProperty({ type: () => ImageDto })
  @Type(() => ImageDto)
  image: ImageDto;

  @ExposeProperty({ type: () => UserDto, isArray: true })
  @Type(() => UserDto)
  users: UserDto[];

  @ExposeProperty({ type: () => SpaceDto, nullable: true, required: false })
  @Type(() => SpaceDto)
  parentSpace?: SpaceDto | null;

  @ExposeProperty({
    type: () => SpaceDto,
    isArray: true,
  })
  @Type(() => SpaceDto)
  childSpaces: SpaceDto[];

  @ExposeProperty({
    type: () => OrderDto,
    isArray: true,
  })
  @Type(() => SpaceDto)
  orders: SpaceDto[];

  @ExposeProperty({
    type: () => PermissionDto,
    isArray: true,
  })
  @Type(() => PermissionDto)
  permissions: PermissionDto[];

  @ExposeProperty({ type: InventoryDto, nullable: true })
  @Type(() => InventoryDto)
  inventory?: InventoryDto | null;
}
