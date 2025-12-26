import { Controller, Get, HttpCode, Param, ParseBoolPipe, ParseIntPipe, Req, Res, Query, UseGuards } from '@nestjs/common';
import type { Request, Response } from 'express';
import { ValidateuserPipe } from './pipes/validateuser/validateuser.pipe';
import { AuthGuard } from './guard/auth/auth.guard';

@Controller('hello')
export class HelloController {
  @Get()
  index(@Req() request: Request, @Res() response: Response) {
    response.status(200).json({ message: 'Hello from HelloController!' });
  }

  @Get('/notfound')
  @HttpCode(404)
  notFoundPage() {
    return '404 Not found';
  }

  @Get('/error')
  @HttpCode(500)
  errorPage() {
    return '500 Internal Server Error';
  }

  @Get('/ticket/:num')
  getNumber(@Param('num', ParseIntPipe) number: string) {
    return `Your ticket number is ${number}`;
  }

  @Get('/active/:status')
  isUserActive(@Param('status', ParseBoolPipe) status: boolean) {
    return status; 
  }

  @Get('/greet')
  @UseGuards(AuthGuard)
  greet(@Query(ValidateuserPipe) query: { name: string, age:number }) {
    return `Hello ${query.name}, you are ${query.age} years old!`;
  }
}
