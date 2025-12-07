import { InputType } from '@nestjs/graphql'

@InputType('CreateLocationDto')
export class CreateLocationDto {
  name: string
  street: string
  houseNumber: number
  city: string
  postalCode: string
}
