export default eventHandler(async (event) => {
    const body = await readBody(event);
    const { userId, productId, quantity} = body;
    
    if (!userId || !productId || !quantity) {
        throw createError({
            statusCode: 400,
            statusMessage: "Missing required fields",
            message: "userId, productId, and quantity are required",
        });
    }

    await prisma.cart.create({
        data: {
            userId,
            productId,
            quantity
        }
    })
    setResponseStatus(event, 201);
    return {
        success: true
    }
})