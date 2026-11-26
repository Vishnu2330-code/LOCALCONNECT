import en from './en.json' with { type: 'json' };
import ta from './ta.json' with { type: 'json' };

export const resources = {
  en: { translation: en },
  ta: { translation: ta },
};

export { en, ta };
export default resources;
