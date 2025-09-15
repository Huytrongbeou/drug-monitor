// middlewares/validateDrug.js
function validateDrug(req, res, next) {
    const { name, dosage, card, pack, perDay } = req.body;

    // 1️⃣ Name phải dài hơn 5 ký tự
    if (!name || name.length <= 5) {
        return res.status(400).json({ message: "Name must be more than 5 characters" });
    }

    // 2️⃣ Dosage phải theo format: XX-morning,XX-afternoon,XX-night
    const dosageRegex = /^\d+-morning,\d+-afternoon,\d+-night$/;
    if (!dosage || !dosageRegex.test(dosage)) {
        return res.status(400).json({ message: "Dosage format invalid. Example: 2-morning,1-afternoon,3-night" });
    }

    // 3️⃣ Card > 1000
    if (!card || Number(card) <= 1000) {
        return res.status(400).json({ message: "Card must be more than 1000" });
    }

    // 4️⃣ Pack > 0
    if (!pack || Number(pack) <= 0) {
        return res.status(400).json({ message: "Pack must be more than 0" });
    }

    // 5️⃣ perDay > 0 và < 90
    if (!perDay || Number(perDay) <= 0 || Number(perDay) >= 90) {
        return res.status(400).json({ message: "PerDay must be between 1 and 89" });
    }

    // Nếu tất cả hợp lệ, tiếp tục
    next();
}

module.exports = validateDrug;