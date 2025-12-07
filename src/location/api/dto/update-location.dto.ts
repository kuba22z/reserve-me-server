import { InputType, PartialType } from '@nestjs/graphql'
import { CreateLocationDto } from './create-location.dto'

@InputType('UpdateLocationDto')
export class UpdateLocationDto extends PartialType(CreateLocationDto) {
  id: number
}
