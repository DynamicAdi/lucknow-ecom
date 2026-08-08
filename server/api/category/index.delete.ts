export default eventHandler(async (event) => {
    const query = getQuery(event);
    const id = query.id || undefined;

    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: "Category ID NAHI diya hai..",
            message: "Behenchod, category id ko tere baap dega?"
        })
    }

    const category = await prisma.category.findUnique({
        where: {
            id: id as string
        }
    })
    
    if (!category) {
        throw createError({
            statusCode: 404,
            statusMessage: "Category he nahi hai",
            message: "kya de rha hai..., hai he nahi category"
        })
    }

    const deletedCategory = await prisma.category.delete({
        where: {
            id: id as string
        }
    })

    setResponseStatus(event, 200);
    return {
        success: true,
        data: deletedCategory
    }
})