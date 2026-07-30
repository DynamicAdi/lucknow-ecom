export default eventHandler(async(event) => {
    const query = getQuery(event);
    const id = query.id || undefined;

    if (!id) {
        throw createError({
            statusCode: 400,
            message: "Please Provide ID to delete any user, Stupid...😩"
        })
    }

    const user = await prisma.user.findUnique({
        where: {id}
    })
    if (!user) {
        throw createError({
            status: 404,
            statusMessage: "andhe aadmi ID sahi id de, tere koi baap nahi hai is ID se.",
            message: "Stupid. user is not available, provide a valid ID. 🤬"
        })
    }
    await prisma.user.delete({
        where: {
            id: id
        }
    })
        return {
            success: true,
            message: "User Vanished Successfully. 😭"
        }
})