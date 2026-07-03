const prisma = require("../config/prisma");
const orderService = require("../services/order.service");
const generateId = require("../utils/generateId");

exports.createOrder = async (req, res) => {

    try {

        const { serviceId, quantity, link } = req.body;

        const userId = req.user.id;

        const service = await prisma.service.findUnique({
            where: {
                id: serviceId
            }
        });

        if (!service) {

            return res.status(404).json({

                success: false,

                message: "Service not found."

            });

        }

        const panelResponse = await orderService.createOrder(

            serviceId,

            userId,

            link,

            quantity

        );

        const order = await prisma.order.create({

            data: {

                orderId: generateId("EMZ-ORD"),

                userId,

                serviceId,

                quantity,

                link,

                charge: service.price * quantity,

                panelOrderId: String(panelResponse.order),

                status: "PROCESSING"

            }

        });

        res.status(201).json({

            success: true,

            message: "Order placed successfully.",

            data: order

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};