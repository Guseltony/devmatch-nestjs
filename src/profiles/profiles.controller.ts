import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { CreateProfileDto, updateProfileDto } from './dto/create-profile.dto';
import { ProfilesService } from './profiles.service';
import type { UUID } from 'crypto';
import { ProfilesGuard } from './profiles.guard';

// ?? let transform our id which is a uuid form into the exact data type... UUID using pipe.. we need ParseUUIDPipe and also we need to import type {UUID} from "crypto"

// the client call ------- controller first

// 'profiles' here in the controller is the prefix for our routes
@Controller('profiles')
export class ProfilesController {
  // will import our service and add it to our controller constructor
  constructor(private ProfilesService: ProfilesService) {}
  //GET /profiles
  @Get()
  // from our service
  findAll() {
    return this.ProfilesService.findAll();
  }
  // get route can often receive a query parameter (can be one or more)
  // findAll(@Query('age') age: number, @Query('location') location: string) {
  //   return [{ age, location }];
  // }
  // without query
  // findAll() {
  //   return [];
  // }

  //  GET /profiles/:id
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: UUID) {
    return this.ProfilesService.findOne(id);
    // } catch (error: unknown) {
    // the error we catch is from the database, the orm we are using and they might have their own error objects that is thrown anytime an error is encounter
    //   if (error instanceof DatabaseException) {
    //     throw new NotFoundException();
    //   }
    //   throw new NotFoundException(error.message);
    // }
    // throw new HttpException('Not Found', HttpStatus.NOT_FOUND); (for throwing Error but for not found error there is another option)
    // throw new NotFoundException(); (let modified this from our services file)
  }

  // POST /profiles
  // for every body there must be a dto (data transform object: this tells us what we are expecting)
  @Post()
  create(@Body() CreateProfile: CreateProfileDto) {
    return this.ProfilesService.create(CreateProfile);
  }

  // PUT /profiles/:id (for updating)
  @Put(':id')
  update(@Param('id', ParseUUIDPipe) id: UUID,
    @Body() updateProfile: updateProfileDto,
  ) {
    return this.ProfilesService.update(id, updateProfile);
  }

  // ?? is good to bind the ValidationPipe at the app level at the main.ts

  // Delete /profiles/:id
  @Delete(':id')
  // binding the class uses @... binding our useGuard
  @UseGuards(ProfilesGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseUUIDPipe) id: UUID) {
    this.ProfilesService.delete(id);
  }
}

// ?? Pipes has two use cases.... transformation and validation
// ?? pipes as a transformation allow us to transform a data to the required format e.g from string to number, an array of string to a string separated by -
// ?? to used pipe validation, we need to install 2 package class-validator and class-transformer

// ** Guards is to determine whether a request will be handle by the route... think of it as the middleware in express... is to determine whether a given request will be handle or not.