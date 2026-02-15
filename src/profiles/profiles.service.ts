import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto, updateProfileDto } from './dto/create-profile.dto';

// install nest via the docx or npx @nestjs/cli new devmatch then npm install
// npx @nestjs/cli generate resource profiles
// npx @nestjs/cli generate module profiles
// npx @nestjs/cli generate services profiles
// npx @nestjs/cli generate controller profiles

// here at our services is where all our logic for our controller endpoint will be made... the functions or logic that our controller will run will be here

// the injectable decorator allow our class e.g ProfileServices to create an instance of it where ever it is imported
@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'Daniel Okafor',
      description:
        'A calm and focused individual who enjoys learning new skills and solving problems.',
    },
    {
      id: randomUUID(),
      name: 'Aisha Bello',
      description:
        'Creative and detail-oriented, with a strong interest in design and storytelling.',
    },
    {
      id: randomUUID(),
      name: 'Michael Adeyemi',
      description:
        'A disciplined and goal-driven person who values consistency and growth.',
    },
    {
      id: randomUUID(),
      name: 'Grace Williams',
      description:
        'Friendly and thoughtful, known for working well with others and adapting quickly.',
    },
    {
      id: randomUUID(),
      name: 'Samuel Johnson',
      description:
        'Analytical and curious, with a passion for technology and continuous improvement.',
    },
    {
      id: randomUUID(),
      name: 'Fatima Sule',
      description:
        'Highly organized and dependable, with a strong sense of responsibility.',
    },
    {
      id: randomUUID(),
      name: 'David Mensah',
      description:
        'Energetic and motivated, always looking for ways to make a positive impact.',
    },
    {
      id: randomUUID(),
      name: 'Chiamaka Nwoye',
      description:
        'Soft-spoken yet confident, with a deep interest in personal development.',
    },
  ];

  // function for our get all profiles
  findAll() {
    return {
      length: this.profiles.length,
      profile: this.profiles,
    };
  }

  // function to get one profile
  findOne(id: string) {
    const matchingProfile = this.profiles.find((profile) => profile.id === id);
    if (!matchingProfile) {
      throw new Error(`Profile with ID ${id} not found.`);
    }
    return matchingProfile;
  }

  // create profile functionality
  create(createProfile: CreateProfileDto) {
    const newProfile = {
      id: randomUUID(),
      name: createProfile.name,
      description: createProfile.description,
    };
    this.profiles.push(newProfile);
    return newProfile;
  }

  // update profile functionality
  update(id: string, updateProfile: updateProfileDto) {
    const existingProfile = this.profiles.find((p) => p.id === id);

    if (!existingProfile) {
      throw new NotFoundException(`Profile with id ${id} not found.`);
    }

    if (updateProfile.name) existingProfile.name = updateProfile.name;
    if (updateProfile.description)
      existingProfile.description = updateProfile.description;

    return existingProfile;
  }

  // delete profile functionalitydelete
  delete(id: string) {
    // find index of the matching profiles
    const matchingProfileIndex = this.profiles.findIndex((p) => p.id === id);

    if (matchingProfileIndex === -1) {
      throw new NotFoundException(`Profile with id ${id} not found.`);
    }

    return this.profiles.splice(matchingProfileIndex, 1);

    // return {
    //   message: 'deleted successfully',
    // };
  }
}

// it is right to throw an HTTP exception error in the service but mostly and as the app grows it is recommended to throw it in  the controller...
