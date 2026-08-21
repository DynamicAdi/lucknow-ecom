export default eventHandler(async(event) => {
    const query = getQuery(event);
      const id = query.id as string | undefined
    const page = Math.max(Number(query.page) || 1, 1)
    const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100)
    const skip = (page - 1) * limit

    if (!id) {
        throw createError({
            message: "id is not provided",
            statusCode: 400
        })
    }

    const data = await prisma.wishlist.findMany({
        where: {
            userId: id
        },
        skip,
        take: limit,
            
    })
    
    setResponseStatus(event, 200)
    return {
        success: true,
        data: data,
    }
})