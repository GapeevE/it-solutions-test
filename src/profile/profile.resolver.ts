import { Args, Context, Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { Profile, Contact } from './profile.model.js';
import { ProfileService } from './services/profile.service.js';
import { ContactsService } from './services/contacts.service.js';
import { ID, Query } from '@nestjs/graphql';
import { IDataloaders } from '../dataloader/contacts.loader.js';

@Resolver(() => Profile)
export class ProfileResolver {
  constructor(
    private profileService: ProfileService, 
    private contactsService: ContactsService
  ) {}

  @Query(() => Profile, { name: 'profile', nullable: true })
  async findOne(
    @Args('id', { type: () => ID })
    id: string,
  ) {
    return this.profileService.findOne(id);
  }

  @Query(() => [Profile], { name: 'profiles' })
  async findAll() {
    return this.profileService.findAll();
  }

  @ResolveField(() => [Contact])
  async contacts(
    @Parent() profile: Profile,
    @Context() context: { loaders: IDataloaders },
  ) {
    return context.loaders.contactsLoader.load(profile.id);
  }
}
