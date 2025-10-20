import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { LoginModel } from '../models/login.model';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async login(loginData: LoginModel): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/auth/login`;
      
      const response = await firstValueFrom(
        this.httpService.post(url, loginData)
      );
      
      // Retorna directamente la respuesta de la API remota
      return response.data;
    } catch (error) {
      
      if (error.response) {
        // Error de la API remota - retorna la respuesta de error de la API
        return error.response.data;
      } else {
        // Error de conexión
        return {
          success: false,
          message: 'Error de conexión con el servidor de autenticación',
          status: 503
        };
      }
    }
  }

  async logout(authHeader: string): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/auth/logout`;
      
      const response = await firstValueFrom(
        this.httpService.post(url, {}, {
          headers: {
            'Authorization': authHeader
          }
        })
      );
      
      // Retorna directamente la respuesta de la API remota
      return response.data;
    } catch (error) {
      
      if (error.response) {
        // Error de la API remota - retorna la respuesta de error de la API
        return error.response.data;
      } else {
        // Error de conexión
        return {
          success: false,
          message: 'Error de conexión con el servidor de autenticación',
          status: 503
        };
      }
    }
  }

  async verify(token: string): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/auth/verify`;
      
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
          message: 'Error de conexión con el servidor de autenticación',
          status: 503
        };
      }
    }
  }

  async refresh(token: string): Promise<any> {
    try {
      const apiRemote = this.configService.get<string>('API_REMOTE') || process.env.API_REMOTE;
      const url = `${apiRemote}/auth/refresh`;
      
      const response = await firstValueFrom(
        this.httpService.post(url, {}, {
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
          message: 'Error de conexión con el servidor de autenticación',
          status: 503
        };
      }
    }
  }

  // TODO: Implementar otros métodos de autenticación
  // - register()
  // - validateUser()
  // - generateToken()
}