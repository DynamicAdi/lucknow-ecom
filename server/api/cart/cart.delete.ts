export default eventHandler(async (event) => {
    const body = getQuery(event);
    const { id } = body;
    
    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: "Missing required fields",
            message: "id, and quantity are required",
        });
    }

    await prisma.cart.delete({
        where: {
            id
        }
    })
    setResponseStatus(event, 200);
    return {
        success: true
    }
})