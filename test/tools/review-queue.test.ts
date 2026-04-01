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
});
