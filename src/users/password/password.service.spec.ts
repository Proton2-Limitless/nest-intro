import { Test, TestingModule } from '@nestjs/testing';
import { PasswordService } from './password.service';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

describe('PasswordService', () => {
  let service: PasswordService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PasswordService],
    }).compile();

    service = module.get<PasswordService>(PasswordService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // hash()
  // plain text -> hash
  // for the same input -> same output
  // bcrypt.hash -> was called
  //             -> password was passed to it and salt rounds
  // mocks $ spies

  // spies is used to check if a method is called in another function by preserving the original information
  // mock can also be used as spies but also provide alternate information, mock is good for unit test that doesnt require delay
  it('should hash password', async () => {
    // mock is used here to mock the bcrypt call so as not to slow the test as bcrypt
    // methods take time and not to test how external library works as they have
    // their own tes
    const mockHash = 'hashed_password';
    (bcrypt.hash as jest.Mock).mockResolvedValue(mockHash);
    const password = 'password123';
    const result = await service.hash(password);

    expect(bcrypt.hash).toHaveBeenCalledWith(password, 10);
    expect(result).toBe(mockHash);
  });

  it('should correctly verify password', async () => {
    // 1. mock bcrypt.compare
    // 2. mock the resolved value
    // 3. call the service method
    // 4. bcrypt.compare - was called with specific arguments
    // 5. We verify if the service method returned what bcrypt.compare() did
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);
    const result = await service.verify('password123', 'hashed_password');
    expect(bcrypt.compare).toHaveBeenCalledWith(
      'password123',
      'hashed_password',
    );
    expect(result).toBe(true);
  });

  it('should fail an incorrect password', async () => {
    (bcrypt.compare as jest.Mock).mockResolvedValue(false);
    const result = await service.verify('wrong_password', 'hashed_password');
    expect(bcrypt.compare).toHaveBeenCalledWith(
      'wrong_password',
      'hashed_password',
    );
    expect(result).toBe(false);
  });
});
