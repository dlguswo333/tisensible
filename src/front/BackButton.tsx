import {useTranslation} from 'react-i18next';

const BackButton = () => {
  const {t} = useTranslation();
  const onClick = () => window.history.back();

  return (
    <div>
      <button
        className='fixed size-12 aspect-square rounded-full flex items-center justify-center p-0.5 text-2xl bg-gray-50 dark:bg-gray-800 active:bg-sky-300/20 border border-gray-200 dark:border-gray-600'
        type='button'
        onClick={onClick}
        aria-label={t('settings.goBack')}
      >
        <svg className='w-full h-full stroke-5 stroke-black dark:stroke-white overflow-visible' viewBox='0 0 100 100'>
          <title>{t('settings.goBack')}</title>
          <path d='M 30 50 L 48 30 M 30 50 L 48 70 M 30 50 L 70 50' style={{strokeLinecap: 'round'}} />
        </svg>
      </button>
      <button
        className='invisible size-12 aspect-square rounded-full flex items-center justify-center p-0.5 text-2xl border'
        type='button'
      >
        <svg className='w-full h-full stroke-5 overflow-visible' viewBox='0 0 100 100'>
          <title>{t('settings.goBack')}</title>
          <path d='M 30 50 L 48 30 M 30 50 L 48 70 M 30 50 L 70 50' style={{strokeLinecap: 'round'}} />
        </svg>
      </button>
    </div>
  );
};

export default BackButton;
