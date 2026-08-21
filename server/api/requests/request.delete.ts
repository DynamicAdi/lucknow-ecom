export default eventHandler(async(event) => {
    const query = getQuery(event);
    const id = (query.id as string) || undefined;

    if (!id) {
        throw createError({
            statusCode: 400,
            message: "kutti ke beej, MAIN CHHIZ ID kidhr hai?",
            statusMessage: "Id Is not provided."
        })
    }

    await prisma.productrequest.delete({
        where: {
            id
        }
    })

    return {
        success: true,
        message: "Request is deleted."
    }
})