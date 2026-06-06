import { describe, expect, it } from 'vitest';

import { createApp } from '../src/app';

describe('createApp', () => {
    it('returns an express app', () => {
        const app = createApp();

        expect(typeof app).toBe('function');
        expect(typeof app.use).toBe('function');
    });
});
