import { validate } from 'class-validator';
import { CreateUserDto } from './create-user.dto';

// write your code to meet your test, test first, code later
describe('CreateUserDto', () => {
  let dto = new CreateUserDto();

  beforeEach(() => {
    dto = new CreateUserDto();
    dto.email = 'test@test.com';
    dto.name = 'Piotr';
    dto.password = '123456A#';
  });

  it('should validate complete valid data', async () => {
    // 3xA
    // Arrange

    // Act
    const errors = await validate(dto);

    // Assert
    expect(errors.length).toBe(0);
  });

  it('should fail on invalid email', async () => {
    dto.email = 'test';

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThan(0);
    // console.log(errors);
    expect(errors[0].property).toBe('email');
    expect(errors[0].constraints).toHaveProperty('isEmail');
  });

  const testPassword = async (password: string, message: string) => {
    dto.password = password;
    const errors = await validate(dto);
    console.log(errors);

    const passwordError = errors.find((error) => error.property === 'password');
    expect(passwordError).not.toBeUndefined();

    const messages = Object.values(passwordError?.constraints ?? {});
    expect(messages).toContain(message);
  };

  // 1. at least one uppercase
  it('should fail without 1 uppercase letter', async () => {
    await testPassword(
      'abcdefa',
      'Password must contain at least 1 uppercase letter',
    );
  });

  // 2. conatin at least one number
  it('should fail without 1 number', async () => {
    await testPassword('abcdefaA', 'Password must contain at least 1 number')
  });

  
  // 3. conatin at least one special character
  it('should fail without 1 special character', async () => {
    await testPassword('abcdefaA1', 'Password must contain at least 1 special character')
  });
});
