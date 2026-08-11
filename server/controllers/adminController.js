const { MASTER_TESTS } = require('../data/masterTests');
const { MASTER_SOURCES } = require('../data/masterSources');

const getAuditLogs = async (req, res) => {
  try {
    const logs = [
      {
        id: 'log_101',
        tenantId: 'global',
        userId: 'usr_admin',
        action: 'UPDATE_TEST_CONTENT',
        resource: 'Test',
        resourceId: 'complete-blood-count',
        ipAddress: '127.0.0.1',
        userAgent: 'Admin Console',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        details: { fieldsChanged: ['patientExplanation'] }
      },
      {
        id: 'log_102',
        tenantId: 'global',
        userId: 'usr_admin',
        action: 'VERIFY_SOURCE',
        resource: 'Source',
        resourceId: 'src-medlineplus',
        ipAddress: '127.0.0.1',
        userAgent: 'Admin Console',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        details: { status: 'verified', tier: 1 }
      }
    ];

    res.json({ success: true, count: logs.length, data: logs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const createTest = async (req, res) => {
  try {
    const newTest = req.body;
    MASTER_TESTS.push(newTest);
    res.status(201).json({ success: true, message: 'Test created successfully.', data: newTest });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAuditLogs, createTest };
