const ACTIVITY_TRANSLATION_KEYS = {
  'daily quiet time': 'dailyQuietTime',
  'өдөр бүрийн чимээгүй цаг': 'dailyQuietTime',
  'чимээгүй цаг': 'dailyQuietTime',
  'morning prayer': 'morningPrayer',
  'үүрийн залбирал': 'morningPrayer',
  'evening prayer': 'eveningPrayer',
  'оройн залбирал': 'eveningPrayer',
  'sunday service': 'sundayService',
  'ням гаригийн үйлчлэл': 'sundayService',
};

export function getLocalizedActivityTitle(title, t) {
  const translationKey = ACTIVITY_TRANSLATION_KEYS[String(title || '').trim().toLowerCase()];
  return translationKey ? t(translationKey) : title;
}
