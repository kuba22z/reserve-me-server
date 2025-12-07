import { ObjectType, OmitType } from '@nestjs/graphql'
import { UserWithGroupDto } from './user-with-group.dto'

@ObjectType('UserDto')
export class UserDto extends OmitType(UserWithGroupDto, ['groups'] as const) {}
