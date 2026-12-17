import { normalizeArabic } from './normalize-arabic.js';

describe('normalizeArabic', () => {
  // الحروف
  it('يحوّل التاء المربوطة إلى هاء', () => {
    expect(normalizeArabic('سماعة')).toBe('سماعه');
  });

  it('يحوّل الألف المقصورة إلى ياء', () => {
    expect(normalizeArabic('مصطفى')).toBe('مصطفي');
  });

  it('يحوّل الألف مع همزة فوقها إلى ألف', () => {
    expect(normalizeArabic('أحمد')).toBe('احمد');
  });

  it('يحوّل الألف مع همزة تحتها إلى ألف', () => {
    expect(normalizeArabic('إسوارة')).toBe('اسواره');
  });

  it('يحوّل الألف الممدودة إلى ألف', () => {
    expect(normalizeArabic('آدم')).toBe('ادم');
  });

  // التشكيل والتطويل
  it('يحذف الفتحة', () => {
    expect(normalizeArabic('سَمَاعَة')).toBe('سماعه');
  });

  it('يحذف الشدة', () => {
    expect(normalizeArabic('سمّاعة')).toBe('سماعه');
  });

  it('يحذف السكون', () => {
    expect(normalizeArabic('سماعةْ')).toBe('سماعه');
  });

  it('يحذف التنوين', () => {
    expect(normalizeArabic('سماعةً')).toBe('سماعه');
  });

  it('يحذف التطويل', () => {
    expect(normalizeArabic('سمــاعة')).toBe('سماعه');
  });

  // الإنجليزية
  it('يحوّل الحروف الإنجليزية الكبيرة إلى صغيرة', () => {
    expect(normalizeArabic('IPHONE')).toBe('iphone');
  });

  // المسافات
  it('يحذف المسافات في البداية والنهاية', () => {
    expect(normalizeArabic('  سماعة   ')).toBe('سماعه');
  });

  it('يجعل المسافات المتكررة في الوسط مسافة واحدة', () => {
    expect(normalizeArabic('سماعة    بلوتوث')).toBe('سماعه بلوتوث');
  });

  // حالات خاصة
  it('يعيد نصاً فارغاً إذا كان النص مسافات فقط', () => {
    expect(normalizeArabic('   ')).toBe('');
  });

  it('يعيد نصاً فارغاً إذا كان النص تشكيلاً فقط', () => {
    expect(normalizeArabic('ًَ')).toBe('');
  });

  it('يجعل كل أشكال الكلمة نفس النتيجة', () => {
    const forms = ['سماعة', 'سماعه', 'سَمَّاعَة', 'سمــاعة', ' سماعة '];
    const results = forms.map((form) => normalizeArabic(form));
    expect(new Set(results).size).toBe(1);
  });
});
