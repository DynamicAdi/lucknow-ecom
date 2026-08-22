// POST /api/payment
// body: { orderId: string, amount: number, method: string, status?: string }
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { orderId, amount, method, status } = body ?? {}

  // Basic validation
  if (!orderId || typeof orderId !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'orderId is required' })
  }
  if (amount === undefined || typeof amount !== 'number' || amount <= 0) {
    throw createError({ statusCode: 400, statusMessage: 'amount must be a positive number' })
  }
  if (!method || typeof method !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'method is required' })
  }

  try {
    // Make sure the related order actually exists
    const order = await prisma.order.findUnique({ where: { id: orderId } })
    if (!order) {
      throw createError({ statusCode: 404, statusMessage: 'Order not found' })
    }

    const payment = await prisma.payment.create({
      data: {
        orderId,
        amount,
        method,
        status: status ?? 'PENDING'
      }
    })

    setResponseStatus(event, 201)
    return payment
  } catch (error: any) {
    if (error.statusCode) throw error
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to create payment',
      data: error.message
    })
  }
})