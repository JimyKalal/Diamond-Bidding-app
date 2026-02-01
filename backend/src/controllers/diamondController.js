const { Diamond } = require("../../models");

exports.createDiamond = async(req, res) => {
    try {
        const { name, basePrice } = req.body;

        const diamond = await Diamond.create({ name, basePrice });
        res.status(201).json({ message: "Diamond created", diamond });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAllDiamonds = async(req, res) => {
    try {
        const diamonds = await Diamond.findAll();
        res.json(diamonds);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateDiamond = async(req, res) => {
    try {
        const { id } = req.params;
        const { name, basePrice } = req.body;

        const diamond = await Diamond.findByPk(id);
        if (!diamond) return res.status(404).json({ message: "Diamond not found" });

        if (name) diamond.name = name;
        if (basePrice !== undefined) diamond.basePrice = basePrice;

        await diamond.save();

        res.json({ message: "Diamond updated", diamond });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteDiamond = async(req, res) => {
    try {
        const { id } = req.params;

        const diamond = await Diamond.findByPk(id);
        if (!diamond) return res.status(404).json({ message: "Diamond not found" });

        // Check if diamond has associated bids
        const { Bid } = require("../../models");
        const bids = await Bid.findAll({ where: { diamondId: id } });
        
        if (bids.length > 0) {
            return res.status(400).json({ 
                message: "Cannot delete diamond with associated bids. Delete bids first." 
            });
        }

        await diamond.destroy();

        res.json({ message: "Diamond deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};