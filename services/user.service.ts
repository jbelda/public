import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class UserService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async getUsers(): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/usuarios`;
      
      const response = await firstValueFrom(
        this.httpService.get(url)
      );
      
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      } else {
        return {
          success: false,
          message: 'Error de conexión con el servidor',
          status: 503
        };
      }
    }
  }

  async getUserById(id: string): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/usuarios/${id}`;
      
      const response = await firstValueFrom(
        this.httpService.get(url)
      );
      
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      } else {
        return {
          success: false,
          message: 'Error de conexión con el servidor',
          status: 503
        };
      }
    }
  }

  async createUser(userData: any): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/usuarios`;
      
      const response = await firstValueFrom(
        this.httpService.post(url, userData)
      );
      
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      } else {
        return {
          success: false,
          message: 'Error de conexión con el servidor',
          status: 503
        };
      }
    }
  }

  async updateUser(id: string, userData: any): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/usuarios/${id}`;
      
      const response = await firstValueFrom(
        this.httpService.put(url, userData)
      );
      
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      } else {
        return {
          success: false,
          message: 'Error de conexión con el servidor',
          status: 503
        };
      }
    }
  }

  async deleteUser(id: string): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/usuarios/${id}`;
      
      const response = await firstValueFrom(
        this.httpService.delete(url)
      );
      
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      } else {
        return {
          success: false,
          message: 'Error de conexión con el servidor',
          status: 503
        };
      }
    }
  }

  async recargar(recargaData: any): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/usuarios/recarga`;
      
      const response = await firstValueFrom(
        this.httpService.post(url, recargaData)
      );
      
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      } else {
        return {
          success: false,
          message: 'Error de conexión con el servidor',
          status: 503
        };
      }
    }
  }

  async pagar(monto: number, token: string): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/usuarios/pagar`;
      
      const response = await firstValueFrom(
        this.httpService.post(url, { monto }, {
          headers: {
            'Authorization': token,
            'Content-Type': 'application/json'
          }
        })
      );
      
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      } else {
        return {
          success: false,
          message: 'Error de conexión con el servidor',
          status: 503
        };
      }
    }
  }

  async validarPago(codigo: string, token: string): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/usuarios/confirmar-pago`;
      
      const response = await firstValueFrom(
        this.httpService.post(url, { codigo }, {
          headers: {
            'Authorization': token,
            'Content-Type': 'application/json'
          }
        })
      );
      
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      } else {
        return {
          success: false,
          message: 'Error de conexión con el servidor',
          status: 503
        };
      }
    }
  }

  async saldo(token: string): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/usuarios/saldo`;
      
      const response = await firstValueFrom(
        this.httpService.get(url, {
          headers: {
            'Authorization': token,
            'Content-Type': 'application/json'
          }
        })
      );
      
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      } else {
        return {
          success: false,
          message: 'Error de conexión con el servidor',
          status: 503
        };
      }
    }
  }
}
