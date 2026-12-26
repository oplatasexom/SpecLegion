import type { Profile } from "@/shared/api/types";

export function authorName(): string {
  return `${PROFILE.firstName} ${PROFILE.lastName.slice(0, 1)}.`;
}

export const PROFILE: Profile = {
  firstName: "Иван",
  lastName: "Долгополов",
  phone: "+7 (909) 415-53-59",
  phoneHref: "+79094155359",
  email: "qulahouse@mail.ru",
};
