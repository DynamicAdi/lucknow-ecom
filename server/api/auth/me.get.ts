export default eventHandler(async (event) => {
    const user = await requireUserSession(event);
    if (!user) {
        throw createError({
            statusCode: 401,
            statusMessage: "Unauthorized",
        })
    }
    return {
        success: true,
        data: user
    }
})