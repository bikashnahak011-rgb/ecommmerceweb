const router = require('express').Router();

router.get('/', (req, res) => {
  const number = process.env.WHATSAPP_NUMBER;
  res.json({ url: `https://wa.me/${number}`, number });
});

module.exports = router;
