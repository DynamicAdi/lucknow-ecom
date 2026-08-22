// DELETE /api/payment?id=xxx
// or:    DELETE /api/payment   body: { id: string }
export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  let id = query.id ? String(query.id) : undefined


  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'id is required' })
  }

  try {
    const existing = await prisma.payment.findUnique({ where: { id } })
    if (!existing) {
      throw createError({ statusCode: 404, statusMessage: 'Payment not found' })
    }

    await prisma.payment.delete({ where: { id } })

    return { success: true, message: 'Payment deleted successfully' }
  } catch (error: any) {
    if (error.statusCode) throw error
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to delete payment',
      data: error.message
    })
  }
})