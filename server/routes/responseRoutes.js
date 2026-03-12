const express = require("express");
const router = express.Router();
const Response = require("../models/Response");
const { Parser } = require("json2csv");

/* ==================================
   Submit Response
================================== */

router.post("/submit", async (req, res) => {
  try {

    const response = new Response({
      formId: req.body.formId,
      answers: req.body.answers
    });

    await response.save();

    res.json({
      success: true,
      message: "Response saved successfully"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to save response"
    });

  }
});


/* ==================================
   Get All Responses By Form
================================== */

router.get("/:formId", async (req, res) => {
  try {

    const responses = await Response.find({
      formId: req.params.formId
    });

    res.json({
      totalResponses: responses.length,
      responses: responses
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch responses"
    });

  }
});


/* ==================================
   Download Responses CSV
================================== */

router.get("/download/:formId", async (req, res) => {

  try {

    const responses = await Response.find({
      formId: req.params.formId
    });

    if (responses.length === 0) {
      return res.status(404).send("No responses found");
    }

    /* Extract answers only */

    const data = responses.map(r => {

      const obj = {};

      Object.keys(r.answers).forEach(key => {

        let value = r.answers[key];

        /* Handle checkbox arrays */

        if (Array.isArray(value)) {
          value = value.join(", ");
        }

        obj[key] = value;

      });

      return obj;

    });

    /* Collect ALL unique fields */

    const allFields = new Set();

    data.forEach(entry => {
      Object.keys(entry).forEach(key => {
        allFields.add(key);
      });
    });

    const fields = Array.from(allFields);

    /* Convert to CSV */

    const parser = new Parser({ fields });

    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");

    res.attachment("responses.csv");

    res.send(csv);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to download CSV"
    });

  }

});

module.exports = router;