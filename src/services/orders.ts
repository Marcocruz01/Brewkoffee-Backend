// Importamos las librerias
import prisma from "../lib/prisma";
import { CreateOrderInput, UpdateOrderStatusInput } from "../validators/orders";

// Tasa de IVA aplicada a todas las órdenes (16% México)
const TAX_RATE = 0.16;

// Select reutilizable con toda la info necesaria para mostrar una orden completa
const orderSelect = {
    id: true,
    type: true,
    customerName: true,
    status: true,
    paid: true,
    subtotal: true,
    tax: true,
    total: true,
    table: {
        select: { id: true, number: true, zone: true }
    },
    employee: {
        select: { id: true, name: true, lastname: true }
    },
    items: {
        select: {
            id: true,
            quantity: true,
            price: true,
            variant: {
                select: {
                    id: true,
                    name: true,
                    product: {
                        select: { id: true, name: true, image: true }
                    }
                }
            }
        }
    },
    createdAt: true,
    updatedAt: true,
} as const;

// Servicio para crear una orden
export const createOrderService = async (employeeId: string, data: CreateOrderInput) => {
    const { type, tableId, items } = data;

    // Si es dine-in, verificamos que la mesa exista y esté en condición de recibir la orden
    if (type === "DINE_IN") {
        const table = await prisma.table.findUnique({ where: { id: tableId } });
        if (!table) throw new Error("Table not found");

        // RESERVED significa que aún no se sienta nadie, no debería recibir órdenes todavía
        if (table.status === "RESERVED") {
            throw new Error("Table is reserved and not yet seated");
        }
    }

    // Verificamos que todas las variantes solicitadas existan
    const variantIds = items.map((item) => item.variantId);
    const variants = await prisma.productVariant.findMany({
        where: { id: { in: variantIds } }
    });

    if (variants.length !== variantIds.length) {
        throw new Error("One or more selected products are not available");
    }

    // Calculamos el subtotal congelando el precio real de cada variante
    let subtotal = 0;
    const orderItemsData = items.map((item) => {
        const variant = variants.find((v) => v.id === item.variantId)!;
        subtotal += variant.price * item.quantity;
        return {
            variantId: item.variantId,
            quantity: item.quantity,
            price: variant.price,
        };
    });

    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    // Creamos la orden junto con sus items en una sola operación
    const order = await prisma.order.create({
        data: {
            type,
            customerName: data.customerName,
            tableId: type === "DINE_IN" ? tableId : null,
            employeeId,
            subtotal,
            tax,
            total,
            items: { create: orderItemsData }
        },
        select: orderSelect
    });

    // Si es dine-in y la mesa estaba disponible, la marcamos como ocupada
    // (si ya estaba ocupada, es una ronda extra de la misma visita, no la tocamos)
    if (type === "DINE_IN" && tableId) {
        const table = await prisma.table.findUnique({ where: { id: tableId } });
        if (table?.status === "AVAILABLE") {
            await prisma.table.update({
                where: { id: tableId },
                data: { status: "OCCUPIED" }
            });
        }
    }

    return order;
}

// Servicio para obtener todas las órdenes, opcionalmente filtradas por status
export const getAllOrdersService = async (status?: string) => {
    const orders = await prisma.order.findMany({
        where: status ? { status: status as any } : undefined,
        select: orderSelect,
        orderBy: { createdAt: "desc" }
    });

    return orders;
}

// Servicio para obtener una orden por ID
export const getOrderByIdService = async (id: string) => {
    const order = await prisma.order.findUnique({
        where: { id },
        select: orderSelect
    });

    if (!order) throw new Error("Order not found");

    return order;
}

// Servicio para obtener las órdenes activas (no entregadas/canceladas) de una mesa específica
export const getOrdersByTableService = async (tableId: string) => {
    const orders = await prisma.order.findMany({
        where: {
            tableId,
            status: { notIn: ["DELIVERED", "CANCELLED"] }
        },
        select: orderSelect,
        orderBy: { createdAt: "asc" }
    });

    return orders;
}

// Servicio para actualizar el status de una orden
export const updateOrderStatusService = async (id: string, data: UpdateOrderStatusInput) => {
    const existingOrder = await prisma.order.findUnique({ where: { id } });
    if (!existingOrder) throw new Error("Order not found");

    const { status } = data;

    const order = await prisma.order.update({
        where: { id },
        data: { status },
        select: orderSelect
    });

    // Si se cancela una orden dine-in, liberamos la mesa de inmediato
    if (status === "CANCELLED" && existingOrder.type === "DINE_IN" && existingOrder.tableId) {
        await prisma.table.update({
            where: { id: existingOrder.tableId },
            data: { status: "AVAILABLE" }
        });
    }

    return order;
}

// Servicio para eliminar una orden del historial
export const deleteOrderService = async (id: string) => {
    const existingOrder = await prisma.order.findUnique({ where: { id } });
    if (!existingOrder) throw new Error("Order not found");

    await prisma.order.delete({ where: { id } });

    return { id };
}