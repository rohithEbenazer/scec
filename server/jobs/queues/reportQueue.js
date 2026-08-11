const EventEmitter = require('events');

/**
 * High-Performance In-Memory Async Job Queue (Queue Layer / Redis Adapter compatible)
 * Manages REPORT_UPLOAD, OCR_PROCESSING, and AI_ANALYSIS jobs asynchronously
 * preventing Express event-loop blocking under high concurrent loads.
 */
class ReportProcessingQueue extends EventEmitter {
  constructor() {
    super();
    this.jobs = new Map();
    this.activeWorkers = 0;
    this.concurrencyLimit = 5;
  }

  addJob(type, payload) {
    const jobId = `job_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const job = {
      id: jobId,
      type,
      payload,
      status: 'PENDING',
      progress: 0,
      result: null,
      error: null,
      createdAt: new Date().toISOString()
    };

    this.jobs.set(jobId, job);
    this.processNext();
    return job;
  }

  getJob(jobId) {
    return this.jobs.get(jobId);
  }

  async processNext() {
    if (this.activeWorkers >= this.concurrencyLimit) return;

    const pendingJob = Array.from(this.jobs.values()).find(j => j.status === 'PENDING');
    if (!pendingJob) return;

    this.activeWorkers++;
    pendingJob.status = 'PROCESSING';
    pendingJob.startedAt = new Date().toISOString();

    try {
      if (pendingJob.type === 'OCR_REPORT_PROCESSING') {
        const ocrService = require('../../services/ocrService');
        const result = await ocrService.extractReportData(pendingJob.payload.fileBuffer, pendingJob.payload.fileName);
        pendingJob.result = result;
      } else if (pendingJob.type === 'AI_RAG_ANALYSIS') {
        const analysisService = require('../../services/analysisService');
        const result = await analysisService.generateReportAnalysis(pendingJob.payload.reportId);
        pendingJob.result = result;
      }

      pendingJob.status = 'COMPLETED';
      pendingJob.completedAt = new Date().toISOString();
      pendingJob.progress = 100;
      this.emit('completed', pendingJob);
    } catch (err) {
      pendingJob.status = 'FAILED';
      pendingJob.error = err.message;
      this.emit('failed', pendingJob);
    } finally {
      this.activeWorkers--;
      this.processNext();
    }
  }
}

const reportQueue = new ReportProcessingQueue();

module.exports = { reportQueue };
