import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private users=[{id:1 , name:"Harin"}];

  findall()
  {
    return this.users;
  }

  findone(id:number)
  {
    return this.users.find(user=>user.id===id);
  }

  create(name:string)
  {
    const user={id:Date.now(),name};
    this.users.push(user);
    return user;
  }
}
  