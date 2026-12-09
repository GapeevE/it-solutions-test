import DataLoader from 'dataloader';
import { Contact } from '../profile/profile.model.js';
import { ContactsRepository } from '../profile/repositories/contacts.repository.js';

export function createContactsLoader(
  contactsRepository: ContactsRepository,
) {
  return new DataLoader<string, Contact[]>(async (basicIds) => {
    const contacts = await contactsRepository.findAllByBasicIds(
      [...basicIds],
    );

    const contactsMap = new Map<string, Contact[]>();

    for (const basicId of basicIds) {
      contactsMap.set(basicId, []);
    }

    for (const contact of contacts) {
      const existing = contactsMap.get(contact.basicId);

      if (existing) {
        existing.push({
          ...contact,
          createdAt: contact.created_at,
          updatedAt: contact.updated_at,
        });
      }
    }

    return basicIds.map((id) => contactsMap.get(id) ?? []);
  });
}

export interface IDataloaders {
  contactsLoader: DataLoader<string, Contact[]>;
}