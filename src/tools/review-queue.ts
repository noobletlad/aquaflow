import { ContentDraft, ContentStatus } from './content-generator.js';

export interface ReviewFeedback {
  draftId: string;
  feedback: string;
  reviewedAt: Date;
}

export class ReviewQueue {
  private drafts: Map<string, ContentDraft> = new Map();
  private feedback: Map<string, ReviewFeedback> = new Map();

  add(draft: ContentDraft): void {
    this.drafts.set(draft.id, { ...draft, updatedAt: new Date() });
  }

  get(id: string): ContentDraft | undefined {
    return this.drafts.get(id);
  }

  getAll(): ContentDraft[] {
    return Array.from(this.drafts.values());
  }

  getByStatus(status: ContentStatus): ContentDraft[] {
    return this.getAll().filter(d => d.status === status);
  }

  getPending(): ContentDraft[] {
    return this.getByStatus('pending_review');
  }

  getApproved(): ContentDraft[] {
    return this.getByStatus('approved');
  }

  getRejected(): ContentDraft[] {
    return this.getByStatus('rejected');
  }

  getScheduled(): ContentDraft[] {
    return this.getByStatus('scheduled');
  }

  getPublished(): ContentDraft[] {
    return this.getByStatus('published');
  }

  submitForReview(id: string): boolean {
    const draft = this.drafts.get(id);
    if (!draft || draft.status !== 'draft') return false;
    
    draft.status = 'pending_review';
    draft.updatedAt = new Date();
    return true;
  }

  approve(id: string): boolean {
    const draft = this.drafts.get(id);
    if (!draft || draft.status !== 'pending_review') return false;
    
    draft.status = 'approved';
    draft.updatedAt = new Date();
    return true;
  }

  reject(id: string, feedback: string): boolean {
    const draft = this.drafts.get(id);
    if (!draft || draft.status !== 'pending_review') return false;
    
    draft.status = 'rejected';
    draft.updatedAt = new Date();
    
    this.feedback.set(id, {
      draftId: id,
      feedback,
      reviewedAt: new Date(),
    });
    
    return true;
  }

  schedule(id: string): boolean {
    const draft = this.drafts.get(id);
    if (!draft || draft.status !== 'approved') return false;
    
    draft.status = 'scheduled';
    draft.updatedAt = new Date();
    return true;
  }

  markPublished(id: string): boolean {
    const draft = this.drafts.get(id);
    if (!draft || draft.status !== 'scheduled') return false;
    
    draft.status = 'published';
    draft.updatedAt = new Date();
    return true;
  }

  getFeedback(id: string): ReviewFeedback | undefined {
    return this.feedback.get(id);
  }

  remove(id: string): boolean {
    this.feedback.delete(id);
    return this.drafts.delete(id);
  }

  clear(): void {
    this.drafts.clear();
    this.feedback.clear();
  }
}
