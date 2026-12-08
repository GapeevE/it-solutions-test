import { Args, Resolver } from "@nestjs/graphql";
import { Profile } from "./profile.model.js";
import { ProfileService } from "./profile.service.js";
import { ID, Query } from '@nestjs/graphql';

@Resolver(() => Profile)
export class ProfileResolver {
    constructor(
        private profileService: ProfileService
    ) {}

    @Query(() => Profile, { name: 'profile', nullable: true })
    async findOne(
        @Args('id', { type: () => ID })
        id: string
    ) {
        return this.profileService.findOne(id)
    }

    @Query(() => [Profile], { name: 'profiles' })
    async findAll() {
        return this.profileService.findAll()
    }
}