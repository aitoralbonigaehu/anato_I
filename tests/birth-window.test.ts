import { describe, expect, it } from 'vitest';
import { birthWindow } from '@/components/scenes/week11/BirthWindow';
import { P3, VARIANT_START } from '@/components/scenes/week11/Birth';

describe('Jaiotza · 11 / 2.2 / p7',()=>{
  it('fills the left atrium before pressing the valve, then fuses the septa over a separate step',()=>{
    const [a,b,c,d,e]=[.13,.27,.39,.538,.61].map(birthWindow);
    expect(a.laFill).toBeLessThan(b.laFill);
    expect(b.laFill).toBeLessThan(c.laFill);
    expect(a.gap).toBe(b.gap);
    expect(c.gap).toBeGreaterThan(0);
    expect(c.gap).toBeLessThan(b.gap);
    expect(d.gap).toBeCloseTo(0);
    expect(d.fuse).toBe(0);
    expect(e.fuse).toBeGreaterThan(0);
    expect(e.fuse).toBeLessThan(1);
    expect(e.gap).toBeCloseTo(0);
  });
  it('keeps the first result fused and switches to a separate case with flow only in its slit',()=>{
    for(let i=0;i<100;i++){
      const state=birthWindow(P3[5]+i*(VARIANT_START-P3[5])/100);
      expect(state.fuse).toBe(1);
      expect(state.gap).toBeCloseTo(0);
      expect(state.flow).toBe(0);
    }
    const variant=birthWindow(VARIANT_START);
    expect(variant.slit).toBe(1);
    expect(variant.gap).toBeGreaterThan(0);
    expect(variant.flow).toBe(0);
    const last=birthWindow(.98);
    expect(last.flow).toBe(1);
    expect(last.fuse).toBeLessThan(1);
    expect(last.mixLA).toBe(1);
    expect(birthWindow(.655).flow).toBe(0);
  });
});
