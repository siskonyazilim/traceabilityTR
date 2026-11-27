/**
 * GTM dataLayer'a başarılı form gönderimi olayı yollar (yalnız sunucudan olumlu yanıt gelince çağırın).
 * Kişisel veri EKLEMEYİN: yalnızca olay, form kimliği, talep türü ve site.
 *
 *   { event: 'generate_lead', form_id: 'contact', form_type: 'sales', site: 'siskon.com.tr' }
 *
 * form_type: sales/support/career/internship/general/other (bu sitede formda konu alanı yok → 'general').
 * Satış filtresi (form_type === 'sales') bu sitede çalışmaz; Ads'te tüm formların sayılıp sayılmayacağı GTM'de karar.
 *
 * @param {{ formType?: string, formId?: string } | string} [options] Eski kullanım: trackLead('contact')
 */
export function trackLead(options = {}) {
  if (typeof window === 'undefined') return;
  const { formType = 'general', formId = 'contact' } = typeof options === 'string' ? { formId: options } : options;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'generate_lead',
    form_id: formId,
    form_type: formType,
    site: window.location.hostname.replace(/^www\./, ''),
  });
}
