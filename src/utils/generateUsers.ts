import { faker } from '@faker-js/faker';

export type User = {
    id: number;
    avatar: string;
    name: string;
    age: number;
    address: string;
    phonenumber: string;
    friendsIds: number[];
    artImage: string;
    usersFriends?: User[]
};

export function generateUsers(count: number): User[] {

    return Array.from({ length: count }).map((_, i) => ({
            id: i,
            avatar: faker.image.avatar(),
            name: faker.person.firstName(),
            age: faker.number.int({ min: 15, max: 42 }),
            address: faker.location.city(),
            phonenumber: faker.phone.number(),
            friendsIds: [...new Set(Array.from({ length: Math.floor(Math.random() * count) }, () => Math.floor(Math.random() * count) + 1))],
            artImage: faker.image.urlPicsumPhotos()
        }));
}
