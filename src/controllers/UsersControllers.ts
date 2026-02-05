import "reflect-metadata";
import {
  Param,
  Body,
  Get,
  Post,
  Put,
  Delete,
  JsonController,
  Params,
  NotFoundError,
  BadRequestError,
  Res,
} from "routing-controllers";
import { MESSAGE_ERROR } from "../const/message-error.const";
import { UsersInterface } from "../interfaces/users.interface";
import { UsersDTO } from "../dto/Users";
import { LoginDTO } from "../dto/Login";
import { HashService } from "../service/HashService";

@JsonController("/users")
export class UsersController {
  users: UsersInterface[] = [];
  password:HashService = new HashService()

  @Get("")
  getAll() {
    return {
      data: [...this.users],
    };
  }

  @Get("/verification/:id")
  verifyIdentifier(@Param("id") id: number | string, @Res() res: any) {
    return this.users.some((users) => users.id === id);
  }

  @Get("/:id")
  getOne(@Param("id") id: number | string, @Res() res: any) {
    try {
      const index = this.findIndex(id);

      if(index === -1) {
        return res.status(400).json({ message: "El usuario no se encuentra registrado" });
      }
      return res.status(201).json({
        message: "Product added successfully",
        data: this.users.find((product) => product.id === id),
      });
    } catch (error) {
      return res.status(500).json({ error: error });
    }
    
  }

  @Post("")
  async createItem(@Body({ validate:true }) productItem: UsersDTO, @Res() res: any) {
    try {
      let data = productItem
      const result = await this.password.hashPassword(productItem.password)
      data.password = result
      const index = this.findIndexEmail(data.email);
      if(index === null) {
         return res.status(400).json({ message: "El usuario invalido" });
      }
      
      this.users.push(data);

      return res.status(201).json({
        message: "Product added successfully",
        data: productItem,
      });
  
    } catch (error) {
      return res.status(500).json({ error: error });
    }
    
  }
  @Post("/login")
  async login(@Body({ validate:true }) productItem: LoginDTO,  @Res() res: any) {
    try{
      console.log(productItem)
      const index = this.findIndexEmail(productItem.email);
      console.log(index)
      const paosswordUser = index?.password ?index?.password: ""
      console.log(index)
      const token = await this.password.verifyPassword(productItem.password, paosswordUser)
      
      if(!token) {
        return res.status(400).json({ message: "Usuario inválido" });
      }
      return res.status(200).json({
          message: "Product added successfully",
          data: index,
      });
    }catch (error) {
      return res.status(500).json({ error: error });
    }
    
  }

  @Put("/:id")
  put(@Param("id") id: number | string, @Body() productItem: UsersInterface,  @Res() res: any) {
    try {
      const index = this.findIndex(id);

      if(index === -1) {
        return res.status(400).json({ message: "Usuario inválido" });
      }
  
      this.users[index] = {
        ...this.users[index],
        ...productItem,
      };
      return res.status(201).json({
          message: "Product added successfully",
          data: productItem,
      });
    } catch (error) {
      return res.status(500).json({ error: error });
    }
  }

  @Delete("/:id")
  remove(@Param("id") id: number | string, @Res() res: any) {
    const index = this.findIndex(id);

    if(index === -1) {
      throw new NotFoundError(MESSAGE_ERROR.NotFound);
    }
        
    this.users = [...this.users.filter((product) => product.id !== id)];
    return res.status(200).json({
         message: "Product removed successfully",
    });
  }

  private findIndex(id: number | string) {
    return this.users.findIndex((product) => product.id === id);
  }

  private findIndexEmail(email: string) {
    return this.users.find((product) => product.email === email);
  }

}
