const { MASTER_TESTS } = require('../data/masterTests');
const Test = require('../models/Test');

const searchTests = async (query = '', category = '', specimen = '', limit = 50) => {
  try {
    // If DB is connected and has records, query DB; otherwise use in-memory MASTER_TESTS
    let allTests = [];
    try {
      allTests = await Test.find({ status: 'active' }).lean();
    } catch (e) {
      // Fallback
    }

    if (!allTests || allTests.length === 0) {
      allTests = MASTER_TESTS;
    }

    const q = query.trim().toLowerCase();

    let filtered = allTests.filter((test) => {
      // Category filter
      if (category && category !== 'All') {
        const matchesCategory = test.category.some((c) => c.toLowerCase() === category.toLowerCase());
        if (!matchesCategory) return false;
      }

      // Specimen filter
      if (specimen && specimen !== 'All') {
        const matchesSpecimen = test.specimenType.some((s) => s.toLowerCase().includes(specimen.toLowerCase()));
        if (!matchesSpecimen) return false;
      }

      if (!q) return true;

      // Match query against multiple fields
      const nameMatch = test.name.toLowerCase().includes(q);
      const canonicalMatch = test.canonicalName.toLowerCase().includes(q);
      const abbrMatch = test.abbreviations.some((a) => a.toLowerCase().includes(q));
      const synonymMatch = test.synonyms.some((s) => s.toLowerCase().includes(q));
      const analyteMatch = test.analytes.some((an) => an.toLowerCase().includes(q));
      const diseaseMatch = test.diseaseAssociations.some((d) => d.toLowerCase().includes(q));
      const purposeMatch = test.purpose.toLowerCase().includes(q);
      const loincMatch = test.loincCode && test.loincCode.toLowerCase().includes(q);

      return nameMatch || canonicalMatch || abbrMatch || synonymMatch || analyteMatch || diseaseMatch || purposeMatch || loincMatch;
    });

    return filtered.slice(0, limit);
  } catch (error) {
    console.error('Error in searchTests service:', error);
    return MASTER_TESTS.slice(0, limit);
  }
};

module.exports = { searchTests };
