// GET /api/payment            -> list all payments (optionally filtered)
// GET /api/payment?id=xxx     -> get a single payment by id
// GET /api/payment?orderId=x  -> list payments for an order
// GET /api/payment?status=x   -> list payments by status
export default defineEventHandler(async (event) => {
  const query = getQuery(event)

  try {
    // Fetch a single payment
    if (query.id) {
      const payment = await prisma.payment.findUnique({
        where: { id: String(query.id) },
        include: { order: true }
      })

      if (!payment) {
        throw createError({ statusCode: 404, statusMessage: 'Payment not found' })
      }

      return payment
    }

    // Fetch a filtered list
    const where: Record<string, string> = {}
    if (query.orderId) where.orderId = String(query.orderId)
    if (query.status) where.status = String(query.status)

    const payments = await prisma.payment.findMany({
      where,
      include: { order: true },
      orderBy: { createdAt: 'desc' }
    })

    return payments
  } catch (error: any) {
    if (error.statusCode) throw error
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch payment(s)',
      data: error.message
    })
  }
})