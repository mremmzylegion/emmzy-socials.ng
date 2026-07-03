const prisma = require("../config/prisma");

exports.getPanels = async (req, res) => {

    try {

        const panels = await prisma.smmPanel.findMany({

            orderBy: {

                createdAt: "desc"

            }

        });

        return res.status(200).json({

            success: true,

            data: panels

        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

exports.createPanel = async (req, res) => {

    try {

        const {

            name,

            apiUrl,

            apiKey

        } = req.body;

        const panel = await prisma.smmPanel.create({

            data: {

                panelId: `EMZ-PNL-${Date.now()}`,

                name,

                apiUrl,

                apiKey,

                isActive: true

            }

        });

        return res.status(201).json({

            success: true,

            data: panel

        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};