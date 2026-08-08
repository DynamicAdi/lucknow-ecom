export default eventHandler(async (event) => {
    const query = getQuery(event);
    const userId = query.userId || undefined;

    const page = Math.max(Number(query.page) || 1, 1)
    const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100)
    const skip = (page - 1) * limit

    if (!userId) {
        throw createError({
            statusCode: 400,
            statusMessage: "Missing required fields",
            message: "userId is required",
        })
    }


    const [cart, total] = await prisma.$transaction([
        prisma.cart.findMany({
            where: {
                userId
            },
            skip,
            take: limit,
            orderBy: {
                id: "asc"
            }
        }),
        prisma.cart.count()
    ])
    setResponseStatus(event, 200);
    return {
        success: true,
        data: cart,
        total
    }
})