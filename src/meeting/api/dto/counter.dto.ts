import { ObjectType } from '@nestjs/graphql'

@ObjectType('CounterDto')
export class CounterDto {
  public count: number

  constructor(data: CounterDto) {
    Object.assign(this, data)
  }
}
