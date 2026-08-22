// PUT /api/payment
// body: { id: string, amount?: number, method?: string, status?: string }
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id, amount, method, status } = body ?? {}

  if (!id || typeof id !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'id is required' })
  }

  const data: Record<string, any> = {}

  if (amount !== undefined) {
    if (typeof amount !== 'number' || amount <= 0) {
      throw createError({ statusCode: 400, statusMessage: 'amount must be a positive number' })
    }
    data.amount = amount
  }
  if (method !== undefined) {
    if (typeof method !== 'string') {
      throw createError({ statusCode: 400, statusMessage: 'method must be a string' })
    }
    data.method = method
  }
  if (status !== undefined) {
    if (typeof status !== 'string') {
      throw createError({ statusCode: 400, statusMessage: 'status must be a string' })
    }
    data.status = status
  }

  if (Object.keys(data).length === 0) {
    throw createError({ statusCode: 400, statusMessage: 'No fields provided to update' })
  }

  try {
    const existing = await prisma.payment.findUnique({ where: { id } })
    if (!existing) {
      throw createError({ statusCode: 404, statusMessage: 'Payment not found' })
    }

    const payment = await prisma.payment.update({
      where: { id },
      data
    })

    return payment
  } catch (error: any) {
    if (error.statusCode) throw error
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to update payment',
      data: error.message
    })
  }
})