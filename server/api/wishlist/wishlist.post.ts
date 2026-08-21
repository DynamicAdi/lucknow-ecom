export default eventHandler(async(event) => {
    const body = await readBody(event);
    const {productId, userId} = body
    if (!userId || !productId) {
        throw createError({
            statusCode: 400,
            message: "product id or user id kon teri amma degi?",
            statusMessage: "UserId and Prorudct Id is not provided."
        })
    }

    const data = await prisma.wishlist.create({
        data: {
            userId,
            productId
        }
    })

    return {
        data: data,
        success: true
    }
})