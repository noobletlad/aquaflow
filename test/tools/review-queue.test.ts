import { describe, expect, it } from 'vitest';
import { ReviewQueue } from '../../src/tools/review-queue';
import { ContentDraft } from '../../src/tools/content-generator';

describe('ReviewQueue', () => {
  const mockDraft: ContentDraft = {
    id: 'draft_1',
    productId: 'prod_123',
    platform: 'instagram',
    type: 'announcement',
    body: 'Test caption',
    hashtags: ['#Test'],
    images: [],
    status: 'draft',
    engagementScore: 75,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it('should add draft to queue', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    
    const drafts = queue.getAll();
    expect(drafts).toHaveLength(1);
    expect(drafts[0].id).toBe('draft_1');
  });

  it('should approve draft', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.submitForReview('draft_1');
    queue.approve('draft_1');
    
    const approved = queue.getApproved();
    expect(approved).toHaveLength(1);
    expect(approved[0].status).toBe('approved');
  });

  it('should reject draft with feedback', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.submitForReview('draft_1');
    queue.reject('draft_1', 'Needs more hashtags');
    
    const rejected = queue.getRejected();
    expect(rejected).toHaveLength(1);
    expect(rejected[0].status).toBe('rejected');
  });

  it('should get drafts by status', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.add({ ...mockDraft, id: 'draft_2', status: 'approved' });
    
    expect(queue.getByStatus('draft')).toHaveLength(1);
    expect(queue.getByStatus('approved')).toHaveLength(1);
  });

  it('should get draft by id', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    
    const draft = queue.get('draft_1');
    expect(draft).toBeDefined();
    expect(draft?.id).toBe('draft_1');
  });

  it('should return undefined for non-existent draft', () => {
    const queue = new ReviewQueue();
    expect(queue.get('non_existent')).toBeUndefined();
  });

  it('should get pending drafts', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.submitForReview('draft_1');
    
    const pending = queue.getPending();
    expect(pending).toHaveLength(1);
    expect(pending[0].status).toBe('pending_review');
  });

  it('should get scheduled drafts', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.submitForReview('draft_1');
    queue.approve('draft_1');
    queue.schedule('draft_1');
    
    const scheduled = queue.getScheduled();
    expect(scheduled).toHaveLength(1);
    expect(scheduled[0].status).toBe('scheduled');
  });

  it('should get published drafts', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.submitForReview('draft_1');
    queue.approve('draft_1');
    queue.schedule('draft_1');
    queue.markPublished('draft_1');
    
    const published = queue.getPublished();
    expect(published).toHaveLength(1);
    expect(published[0].status).toBe('published');
  });

  it('should schedule approved draft', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.submitForReview('draft_1');
    queue.approve('draft_1');
    const result = queue.schedule('draft_1');
    
    expect(result).toBe(true);
    expect(queue.getByStatus('scheduled')).toHaveLength(1);
  });

  it('should not schedule non-approved draft', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    const result = queue.schedule('draft_1');
    
    expect(result).toBe(false);
  });

  it('should mark scheduled draft as published', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.submitForReview('draft_1');
    queue.approve('draft_1');
    queue.schedule('draft_1');
    const result = queue.markPublished('draft_1');
    
    expect(result).toBe(true);
    expect(queue.getByStatus('published')).toHaveLength(1);
  });

  it('should not mark non-scheduled draft as published', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    const result = queue.markPublished('draft_1');
    
    expect(result).toBe(false);
  });

  it('should get feedback for rejected draft', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.submitForReview('draft_1');
    queue.reject('draft_1', 'Fix the hashtags');
    
    const feedback = queue.getFeedback('draft_1');
    expect(feedback).toBeDefined();
    expect(feedback?.feedback).toBe('Fix the hashtags');
  });

  it('should return undefined for non-existent feedback', () => {
    const queue = new ReviewQueue();
    expect(queue.getFeedback('non_existent')).toBeUndefined();
  });

  it('should remove draft from queue', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    
    const result = queue.remove('draft_1');
    expect(result).toBe(true);
    expect(queue.getAll()).toHaveLength(0);
  });

  it('should return false when removing non-existent draft', () => {
    const queue = new ReviewQueue();
    const result = queue.remove('non_existent');
    expect(result).toBe(false);
  });

  it('should clear all drafts and feedback', () => {
    const queue = new ReviewQueue();
    queue.add(mockDraft);
    queue.add({ ...mockDraft, id: 'draft_2' });
    queue.submitForReview('draft_1');
    queue.reject('draft_1', 'Feedback');
    
    queue.clear();
    
    expect(queue.getAll()).toHaveLength(0);
    expect(queue.getFeedback('draft_1')).toBeUndefined();
  });
});
