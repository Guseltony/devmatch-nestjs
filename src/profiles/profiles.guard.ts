import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class ProfilesGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    return false;
  }
}

// the guard job is to determine whether a single request will be handle or not base on the return boolean either true or false base on the logic given
// every guard smust implement canActivate function
// guard can also be implemented as global, specific controller request, controller class
// to implement authorization in the app you will most likely used the passport.js
