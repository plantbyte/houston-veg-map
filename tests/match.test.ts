import { describe, expect, it } from 'vitest';
import { containsText } from '../src/lib/match';

describe('containsText', () => {
  it.each(['dac biet', 'ĐẶC BIỆT', 'com chien'])('finds "%s" in a Vietnamese name', (text) => {
    expect(containsText('Special fried rice (Cơm Chiên Đặc Biệt)', text)).toBe(true);
  });

  it('finds a Chinese name inside an English one', () => {
    expect(containsText('Water Drop Teahouse 滴水坊', '滴水坊')).toBe(true);
  });
});
