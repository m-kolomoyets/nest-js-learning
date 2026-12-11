import { IsString, MaxLength, MinLength } from 'class-validator';
import { STRING_MAX_LENGTH_DEFAULT } from '../../common/constants.js';

export class CreateCoffeeDto {
  @IsString()
  @MinLength(1, { message: 'Coffee name should be a non-empty string' })
  @MaxLength(STRING_MAX_LENGTH_DEFAULT, {
    message: 'Coffee name maximum length is 64 characters',
  })
  readonly name: string;

  @IsString()
  @MinLength(1, { message: 'Coffee brand should be a non-empty string' })
  @MaxLength(STRING_MAX_LENGTH_DEFAULT, {
    message: 'Coffee brand maximum length is 64 characters',
  })
  readonly brand: string;

  @IsString({ each: true })
  readonly flavors: string[];
}
