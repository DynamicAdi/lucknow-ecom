export default eventHandler(async(event) => {
    const query = getQuery(event);
    const id = query.id as string || undefined

    if (!id) {
        throw createError({
            statusCode: 400,
            message: "Madarchod, ID kon teri randi maa degi?",
            statusMessage: "ID is not provided"
        })
    }

    await prisma.wishlist.delete({
        where: {
            id
        }
    })

    setResponseStatus(event, 200)
    return {
        message: "Removed Item from wishlist.",
        success: true
    }
})