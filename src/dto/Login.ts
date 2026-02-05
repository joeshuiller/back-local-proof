import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";
import { LoginInterface } from "../interfaces/login.interface";

export class LoginDTO implements LoginInterface {

    @IsEmail({}, { message: 'El formato del email es inválido' })
    email: string;
    
    @IsString()
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
    password: string;
    
}