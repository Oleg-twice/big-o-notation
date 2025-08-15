import { useState, useEffect, useMemo } from 'react';
import { generateUsers, type User } from '../utils/generateUsers';


export const useUsers = () => {
    const [usersMap, setUsersMap] = useState<Record<string, User>>({});
    
    const usersId = useMemo(() => Object.keys(usersMap), [usersMap]);

    const usersWithFriends = useMemo(() => {
        const getSortedFriendsMap = (ids: number[]) => {
            const unsorted = ids.map((friendId) => usersMap[friendId]);
            return [...unsorted].sort((a, b) => (a?.age ?? 0) - (b?.age ?? 0))
        }

        return Object.keys(usersMap).reduce((acc, userId) => ({
            ...acc,
            [userId]: {
                ...usersMap[userId],
                usersFriends: getSortedFriendsMap(usersMap[userId].friendsIds)
            },
        }), {}) as Record<string, User>;
    }, [usersMap]);

    useEffect(() => {
        const usersList = generateUsers(50);

        setUsersMap(() => usersList.reduce((acc, user) => {
            return ({
                ...acc,
                [user.id]: user,
            });
        }, {}));
    }, []);

    return {
        usersId,
        usersMap: usersWithFriends
    };
};
