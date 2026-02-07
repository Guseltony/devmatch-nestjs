import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateProfileDto, updateProfileDto } from './dto/create-profile.dto';
import { ProfilesService } from './profiles.service';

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
  findOne(@Param('id') id: string) {
    return this.ProfilesService.findOne(id);
  }

  // POST /profiles
  // for every body there must be a dto (data transform object: this tells us what we are expecting)
  @Post()
  create(@Body() CreateProfile: CreateProfileDto) {
    return this.ProfilesService.create(CreateProfile);
  }

  // PUT /profiles/:id (for updating)
  @Put(':id')
  update(@Param('id') id: string, @Body() updateProfile: updateProfileDto) {
    return this.ProfilesService.update(id, updateProfile);
  }

  // Delete /profiles/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id') id: string) {
    this.ProfilesService.delete(id);
  }
}
