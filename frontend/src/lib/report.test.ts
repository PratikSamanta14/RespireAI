import { describe, it, expect } from 'vitest';
import { generateReport, resolveReportSourceFile } from './report';

describe('generateReport', () => {
  it('includes both the patient details and analysis result for a downloaded report', () => {
    const report = generateReport({
      prediction: {
        predicted_class: 0,
        label: 'Healthy / Normal',
        description: 'No abnormal sounds detected.',
        confidence: 0.91,
        raw_predictions: [0.91, 0.04, 0.03, 0.02],
      },
      fileName: 'sample.wav',
      fileSize: '1.23 MB',
      uploadTime: '2026-08-14 10:00:00',
      analysisTime: '1.2s',
      patientDetails: {
        name: 'Jane Doe',
        age: 31,
        gender: 'female',
        patientId: 'P-001',
        dateOfBirth: '1994-01-01',
        contactNumber: '5551234',
        email: 'jane@example.com',
        address: '123 Health St',
        medicalHistory: 'No prior issues',
        currentMedications: 'None',
        allergies: 'None',
      },
    });

    expect(report).toContain('RespireAI - Respiratory Analysis Report');
    expect(report).toContain('Jane Doe');
    expect(report).toContain('Healthy / Normal');
    expect(report).toContain('91.0%');
  });

  it('falls back to the recorded file when no uploaded file is available', () => {
    const uploadedFile = null;
    const recordedFile = new File(['audio'], 'recording.webm', { type: 'audio/webm' });

    expect(resolveReportSourceFile(uploadedFile, recordedFile)).toBe(recordedFile);
  });
});
