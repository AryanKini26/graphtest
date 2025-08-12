/**
 * Validates a single user object.
 * @param {Object} user - User object to validate.
 * @throws {Error} If required fields are missing.
 */
export function validateUser(user) {
    if (!user.name || !user.email) {
        throw new Error(`User data incomplete: ${JSON.stringify(user)}`);
    }
}
