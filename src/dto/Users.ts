import { IsDateString, IsNotEmpty, MaxLength, MinLength } from "class-validator";
import { UsersInterface } from "../interfaces/users.interface";

export class UsersDTO implements UsersInterface {
    @IsNotEmpty()
    id: string;
    
    @MinLength(6)
    @MaxLength(100)
    name: string;
    
    @MinLength(10)
    @MaxLength(200)
    email: string;

    @MinLength(8)
    @MaxLength(200)
    password: string;
    
    @IsNotEmpty()
    logo: string;
    
    @IsDateString()
    date_release: Date;
    
    @IsDateString()
    date_revision: Date;
}