const request = require('supertest');
const app = require('../src/server');

describe('POST /api/loan-decision', () => {
  describe('input validation', () => {
    it('returns 400 when personalCode is missing', async () => {
      const res = await request(app)
        .post('/api/loan-decision')
        .send({ loanAmount: 5000, loanPeriod: 24 });
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('returns 400 when loanAmount is below minimum', async () => {
      const res = await request(app)
        .post('/api/loan-decision')
        .send({ personalCode: '49002010976', loanAmount: 1000, loanPeriod: 24 });
      expect(res.status).toBe(400);
    });

    it('returns 400 when loanAmount is above maximum', async () => {
      const res = await request(app)
        .post('/api/loan-decision')
        .send({ personalCode: '49002010976', loanAmount: 15000, loanPeriod: 24 });
      expect(res.status).toBe(400);
    });

    it('returns 400 when loanPeriod is below minimum', async () => {
      const res = await request(app)
        .post('/api/loan-decision')
        .send({ personalCode: '49002010976', loanAmount: 5000, loanPeriod: 6 });
      expect(res.status).toBe(400);
    });

    it('returns 400 when loanPeriod is above maximum', async () => {
      const res = await request(app)
        .post('/api/loan-decision')
        .send({ personalCode: '49002010976', loanAmount: 5000, loanPeriod: 72 });
      expect(res.status).toBe(400);
    });
  });

  describe('loan decisions', () => {
    it('rejects user with debt', async () => {
      const res = await request(app)
        .post('/api/loan-decision')
        .send({ personalCode: '49002010965', loanAmount: 5000, loanPeriod: 24 });
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.decision).toBe('rejected');
    });

    it('approves segment 3 user for maximum amount', async () => {
      const res = await request(app)
        .post('/api/loan-decision')
        .send({ personalCode: '49002010998', loanAmount: 2000, loanPeriod: 12 });
      expect(res.status).toBe(200);
      expect(res.body.decision).toBe('approved');
      expect(res.body.approvedAmount).toBe(10000);
    });

    it('returns success:true with decision in response', async () => {
      const res = await request(app)
        .post('/api/loan-decision')
        .send({ personalCode: '49002010987', loanAmount: 3000, loanPeriod: 12 });
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body).toHaveProperty('decision');
      expect(res.body).toHaveProperty('approvedAmount');
      expect(res.body).toHaveProperty('approvedPeriod');
      expect(res.body).toHaveProperty('reasoning');
    });
  });
});
