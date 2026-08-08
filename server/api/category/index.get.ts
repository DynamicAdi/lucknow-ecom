export default eventHandler(async (event) => {
    const query = getQuery(event);
    const id = query.id || undefined;
    const all = query.all || undefined;

    const page = Math.max(Number(query.page) || 1, 1)
    const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100)
    const skip = (page - 1) * limit

    if (id) {
        const category = await prisma.category.findUnique({
            where: {
                id: id as string
            }
        })
        setResponseStatus(event, 200);
        return {
            success: true,
            data: category
        }
    }

    if (all) {
        const categories = await prisma.category.findMany();
        setResponseStatus(event, 200);
        return {
            success: true,
            data: categories
        }
    }

    const [categories, total] = await prisma.$transaction([
        prisma.category.findMany({
            skip,
            take: limit,
            orderBy: {
                id: "asc"
            }
        }),
        prisma.category.count()
    ])
    setResponseStatus(event, 200);
    return {
        success: true,
        data: categories,
        total
    }
})

