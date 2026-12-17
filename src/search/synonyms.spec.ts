import { expandQuery } from './synonyms.js';

describe('expandQuery', () => {
  // كلمة لها مرادفات
  it('يعيد مرادفات الكلمة', () => {
    expect(expandQuery('موبايل')).toContain('هاتف');
  });

  it('يبقي الكلمة نفسها في قائمتها', () => {
    expect(expandQuery('موبايل')).toContain('موبايل');
  });

  it('يعمل في الاتجاهين', () => {
    expect(expandQuery('هاتف')).toContain('موبايل');
  });

  it('يعيد المجموعة كاملة', () => {
    expect(expandQuery('جوال').sort()).toEqual(
      [
        'هاتف',
        'هواتف',
        'جوال',
        'موبايل',
        'موبايلات',
        'تلفون',
        'mobile',
        'phone',
      ].sort(),
    );
  });

  it('لا يخلط بين المجموعات', () => {
    expect(expandQuery('موبايل')).not.toContain('جزمه');
  });

  // التوحيد
  it('يجد الكلمة حتى لو كُتبت بشكل مختلف', () => {
    expect(expandQuery('أحذية')).toContain('جزمه');
    expect(expandQuery('احذيه')).toContain('جزمه');
  });

  it('يتجاهل حالة الحروف الإنجليزية', () => {
    expect(expandQuery('MOBILE')).toContain('هاتف');
  });

  it('يعيد كلمات موحّدة', () => {
    expect(expandQuery('كندرة')).toContain('كندره');
    expect(expandQuery('كندرة')).not.toContain('كندرة');
  });

  // كلمة بلا مرادفات
  it('يعيد الكلمة وحدها إذا لم يكن لها مرادفات', () => {
    expect(expandQuery('خلاط')).toEqual(['خلاط']);
  });

  it('يعيد الكلمة موحّدة إذا لم يكن لها مرادفات', () => {
    expect(expandQuery('خلاطة')).toEqual(['خلاطه']);
  });

  it('لا يجد مرادفات لجزء من كلمة', () => {
    expect(expandQuery('موب')).toEqual(['موب']);
  });
});
