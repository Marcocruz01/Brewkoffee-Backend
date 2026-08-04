import prisma from "../lib/prisma";
import { CreatePaymentInput } from "../validators/payments";

export const createPaymentService = async (employeeId: string, data: CreatePaymentInput) => {
    const { tableId, orderIds, method } = data;

    const orders = await prisma.order.findMany({
        where: { id: { in: orderIds } }
    });

    if (orders.length !== orderIds.length) {
        throw new Error("One or more orders were not found");
    }

    // Solo bloqueamos si la orden fue cancelada o si YA se pagó — DELIVERED es un estado válido para cobrar
    const invalidOrder = orders.find((o) => o.status === "CANCELLED" || o.paid);
    if (invalidOrder) {
        throw new Error(invalidOrder.paid ? "This order was already paid" : "This order was cancelled");
    }

    const amount = orders.reduce((sum, order) => sum + order.total, 0);

    const payment = await prisma.$transaction(async (tx) => {
        const newPayment = await tx.payment.create({
            data: { tableId: tableId ?? null, employeeId, amount, method }
        });

        const allTakeout = orders.every((o) => o.type === "TAKEOUT");

        await tx.order.updateMany({
            where: { id: { in: orderIds } },
            data: {
                paid: true,
                ...(allTakeout ? { status: "DELIVERED" } : {})
            }
        });

        if (tableId) {
            await tx.table.update({
                where: { id: tableId },
                data: { status: "AVAILABLE" }
            });
        }

        return newPayment;
    });

    return payment;
}

// Para el Dashboard del admin: total de ventas, agrupable por método/fecha
export const getAllPaymentsService = async () => {
    return prisma.payment.findMany({
        select: {
            id: true,
            amount: true,
            method: true,
            table: { select: { number: true } },
            employee: { select: { name: true, lastname: true } },
            createdAt: true,
        },
        orderBy: { createdAt: "desc" }
    });
}