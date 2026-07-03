const prisma = require("../config/prisma");

/*
|--------------------------------------------------------------------------
| Get All Services
|--------------------------------------------------------------------------
*/

exports.getAllServices = async (req, res) => {

    try {

        const services = await prisma.service.findMany({

            where: {

                isActive: true

            },

            include: {

                category: true

            }

        });

        res.status(200).json({

            success: true,

            data: services

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};