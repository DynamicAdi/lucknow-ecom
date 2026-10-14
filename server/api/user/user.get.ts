export default eventHandler(async (event) => {
    const query = getQuery(event)

    const id = query.id as string | undefined
    const email = query.email as string | undefined
    const username = query.username as string | undefined

    const page = Math.max(Number(query.page) || 1, 1)
    const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100)
    const skip = (page - 1) * limit

    if (id) {
        const user = await prisma.user.findUnique({
            where: { id }
        })

        if (!user) {
            throw createError({
                statusCode: 404,
                statusMessage: "User Not Found"
            })
        }

        return {
            success: true,
            data: user
        }
    }

        if (username) {
        const user = await prisma.user.findUnique({
            where: { username }
        })

        if (!user) {
            throw createError({
                statusCode: 404,
                statusMessage: "User Not Found"
            })
        }

        return {
            success: true,
            data: user
        }
    }

        if (email) {
        const user = await prisma.user.findUnique({
            where: { email }
        })

        if (!user) {
            throw createError({
                statusCode: 404,
                statusMessage: "User Not Found"
            })
        }

        return {
            success: true,
            data: user
        }
    }

    const [users, total] = await prisma.$transaction([
        prisma.user.findMany({
            skip,
            take: limit,
            orderBy: {
                id: "asc"
            }
        }),
        prisma.user.count()
    ])

    return {
        success: true,
        data: users,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    }
})