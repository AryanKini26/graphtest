import { validateUser } from "./validateUser.js";
import { formatJoinDate } from "./formatJoinDate.js";

/**
 * Processes an array of users recursively.
 * @param {Array} users - Array of user objects.
 * @returns {Array} Processed user data.
 */
export function processUsers(users) {
    if (!Array.isArray(users)) {
        throw new Error("Input must be an array of users.");
    }

    return users
        .filter(user => user.isActive)
        .map(user => {
            validateUser(user);

            const processedUser = {
                name: user.name.trim(),
                email: user.email.trim().toLowerCase(),
                joined: formatJoinDate(user.joined)
            };

            if (Array.isArray(user.subordinates) && user.subordinates.length > 0) {
                processedUser.subordinates = processUsers(user.subordinates);
            }

            return processedUser;
        });
}
