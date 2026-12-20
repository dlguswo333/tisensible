import {useAtomValue, useSetAtom} from 'jotai';
import {atomWithReset} from 'jotai/utils';
import {memo, type ReactElement, useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {NavLink, useMatch} from 'react-router';
import CompassIcon from './CompassIcon';
import SettingsIcon from './SettingsIcon';
import SpeedometerIcon from './SpeedometerIcon';

type ButtonProps = {
  text: string;
  icon: ReactElement;
  to: string;
  replace: boolean;
  rightDivider?: boolean;
};

const highlightAtom = atomWithReset<null | {left: number; scaleX: number}>(null);

const Button = ({text, icon, to, replace, rightDivider}: ButtonProps) => {
  const navLinkRef = useRef<HTMLAnchorElement>(null);
  const setHighlight = useSetAtom(highlightAtom);
  const isActive = useMatch({path: to});

  useEffect(() => {
    const navLink = navLinkRef.current;
    const navBar = navLink?.parentElement;
    if (!isActive || !navLink || !navBar) {
      return;
    }
    const update = () => {
      const navLinkClientRect = navLink.getBoundingClientRect();
      const navBarClientRect = navBar.getBoundingClientRect();
      const navBarBorderLeftWidth = parseFloat(getComputedStyle(navBar).borderLeftWidth);
      const navBarBorderRightWidth = parseFloat(getComputedStyle(navBar).borderRightWidth);
      const left = navLinkClientRect.left - navBarClientRect.left - navBarBorderLeftWidth - 1 / devicePixelRatio;
      const scaleX =
        (navLinkClientRect.width + 2 / devicePixelRatio) /
        (navBarClientRect.width - navBarBorderLeftWidth - navBarBorderRightWidth);
      setHighlight({left, scaleX});
    };
    update();
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(navLink);
    resizeObserver.observe(navBar);
    return () => resizeObserver.disconnect();
  }, [isActive, setHighlight]);

  return (
    <>
      <NavLink
        to={to}
        ref={navLinkRef}
        draggable={false}
        replace={replace}
        className='relative text-black dark:text-white min-w-15 px-5 first-of-type:pl-6 last-of-type:pr-6 py-1.5 flex flex-col items-center justify-center text-[0.7rem] active:bg-sky-300/20 transition-colors'
      >
        <div className='size-7.5 grid place-items-center'>{icon}</div>
        {text}
      </NavLink>
      {!!rightDivider && <span className='relative w-px self-stretch bg-gray-400 dark:bg-gray-600' />}
    </>
  );
};

const ButtonHighlight = () => {
  const highlight = useAtomValue(highlightAtom);

  if (highlight === null) {
    return null;
  }

  const {left, scaleX} = highlight;
  return (
    <span
      className={`absolute bg-sky-300/50 will-change-transform w-full h-full transition-transform duration-200 ease-out`}
      style={{transform: `translateX(${left}px) scaleX(${scaleX})`, transformOrigin: 'left center'}}
    />
  );
};

type NavBarProps = {
  hide: boolean;
};

const NavBar = memo(({hide}: NavBarProps) => {
  const {t} = useTranslation();

  return (
    <nav
      inert={hide}
      className='shrink-0 sticky mt-4 mb-8 bottom-8 self-center flex overflow-clip [overflow-clip-margin:32px]'
    >
      <div
        className={`relative flex flex-row border-gray-400 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-sm shadow-gray-600/50 dark:shadow-black/50 border rounded-4xl overflow-hidden transition-transform ${hide ? 'translate-y-56' : ''}`}
      >
        <ButtonHighlight />
        <Button text={t('navBar.compass')} icon={<CompassIcon />} to='/compass' replace={true} rightDivider={true} />
        <Button
          text={t('navBar.speedometer')}
          icon={<SpeedometerIcon />}
          to='/speedometer'
          replace={true}
          rightDivider={true}
        />
        <Button text={t('navBar.settings')} icon={<SettingsIcon />} to='/settings' replace={false} />
      </div>
    </nav>
  );
});
NavBar.displayName = 'NavBar';

export default NavBar;
