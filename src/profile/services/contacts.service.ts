import { Injectable } from '@nestjs/common';
import { contactsMapper, profileMapper, profilesMapper } from '../profile.mapper.js';
import { ContactsRepository } from '../repositories/contacts.repository.js';

@Injectable()
export class ContactsService {
  constructor(private contactsRepository: ContactsRepository) {}

  async findAll(basicId: string) {
    const profiles = await this.contactsRepository.findAll(basicId);
    return contactsMapper(profiles);
  }
}
