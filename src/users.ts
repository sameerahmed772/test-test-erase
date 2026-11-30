export function createUser(input: { avatar: string; email: string; name: string }) {
    return {
        avatar: input.avatar,
        email: input.email,
        name: input.name,
    }
}