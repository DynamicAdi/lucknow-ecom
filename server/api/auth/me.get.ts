export default eventHandler(async (event) => {
    const session = await getUserSession(event);
    if (!session) {
        throw createError({
            statusCode: 401,
            statusMessage: "Unauthorized",
        })
    }
    return {
        success: true,
        loggedIn: !!session.user,
        data: session || null
    }
})