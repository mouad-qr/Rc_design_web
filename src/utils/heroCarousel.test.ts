import test from 'node:test';
import assert from 'node:assert/strict';
import { HERO_SLIDES, getNextSlideIndex, getPrevSlideIndex } from './heroCarousel';

test('HERO_SLIDES defines 3 distinct slides matching center, right, and left compositions', () => {
  assert.equal(HERO_SLIDES.length, 3);
  assert.deepEqual(
    HERO_SLIDES.map((s) => s.align),
    ['center', 'right', 'left']
  );
  for (const slide of HERO_SLIDES) {
    assert.ok(slide.headline.length > 5);
    assert.ok(slide.imageSrc.startsWith('/src/assets/images/'));
  }
});

test('getNextSlideIndex wraps cleanly back to 0 at end of carousel', () => {
  assert.equal(getNextSlideIndex(0, 3), 1);
  assert.equal(getNextSlideIndex(1, 3), 2);
  assert.equal(getNextSlideIndex(2, 3), 0);
});

test('getPrevSlideIndex wraps cleanly to last slide when at index 0', () => {
  assert.equal(getPrevSlideIndex(0, 3), 2);
  assert.equal(getPrevSlideIndex(2, 3), 1);
  assert.equal(getPrevSlideIndex(1, 3), 0);
});
