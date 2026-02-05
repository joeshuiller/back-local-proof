import * as bcrypt from 'bcrypt';
export class  HashService{
    private saltRounds = 12;

    async hashPassword(plainPassword: string): Promise<string> {
      return await bcrypt.hash(plainPassword, this.saltRounds);
    }

    async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
      return await bcrypt.compare(plainPassword, hashedPassword);
    }
}