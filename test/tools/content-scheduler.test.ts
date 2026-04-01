import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ContentScheduler, ScheduledPost } from '../../src/tools/content-scheduler';

describe('ContentScheduler', () => {
  let scheduler: ContentScheduler;

  beforeEach(() => {
    scheduler = new ContentScheduler();
  });

  const mockPost: Omit<ScheduledPost, 'id' | 'status'> = {
    contentId: 'draft_1',
    platform: 'instagram',
    body: 'Test post',
    scheduledAt: new Date(Date.now() + 86400000),
  };

  it('should schedule a post', async () => {
    const postId = await scheduler.schedule(mockPost);
    expect(postId).toBeDefined();
    
    const scheduled = scheduler.getScheduled();
    expect(scheduled).toHaveLength(1);
  });

  it('should get optimal posting times', () => {
    const times = scheduler.getOptimalTimes('instagram');
    expect(times).toBeDefined();
    expect(Array.isArray(times)).toBe(true);
  });

  it('should cancel scheduled post', async () => {
    const postId = await scheduler.schedule(mockPost);
    const cancelled = scheduler.cancel(postId);
    
    expect(cancelled).toBe(true);
    expect(scheduler.getScheduled()).toHaveLength(0);
  });

  it('should get posts by platform', async () => {
    await scheduler.schedule(mockPost);
    await scheduler.schedule({
      ...mockPost,
      contentId: 'draft_2',
      platform: 'blog',
      scheduledAt: new Date(Date.now() + 86400000),
    });
    
    const instagramPosts = scheduler.getByPlatform('instagram');
    expect(instagramPosts).toHaveLength(1);
  });
});