import { Controller, Get, Post, Put, Delete, Body, Param, Headers } from '@nestjs/common';
import { UserService } from '../services/user.service';

@Controller('usuarios')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getUsers() {
    return await this.userService.getUsers();
  }

  @Get('saldo')
  async saldo(@Headers('authorization') auth: string) {
    return await this.userService.saldo(auth);
  }

  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return await this.userService.getUserById(id);
  }

  @Post()
  async createUser(@Body() userData: any) {
    return await this.userService.createUser(userData);
  }

  @Put(':id')
  async updateUser(@Param('id') id: string, @Body() userData: any) {
    return await this.userService.updateUser(id, userData);
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    return await this.userService.deleteUser(id);
  }

  @Post('recargar')
  async recargar(@Body() recargaData: any) {
    return await this.userService.recargar(recargaData);
  }

  @Post('pagar')
  async pagar(@Body() body: { monto: number }, @Headers('authorization') auth: string) {
    return await this.userService.pagar(body.monto, auth);
  }

  @Post('confirmar-pago')
  async confirmarPago(@Body() body: { codigo: string }, @Headers('authorization') auth: string) {
    return await this.userService.validarPago(body.codigo, auth);
  }
}
