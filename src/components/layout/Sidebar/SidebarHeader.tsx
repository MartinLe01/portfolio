import { Button } from '../../ui/Button';
import lpOpen from '../../../assets/left_panel_open.svg';
import lpClose from '../../../assets/left_panel_close.svg';
import type { Translations } from '../../../types';

type SidebarHeaderProps = {
  isOpen: boolean;
  onClick: (isOpen: boolean) => void;
  t: Translations;
};

export function SidebarHeader({ isOpen, onClick, t }: SidebarHeaderProps) {
  return (
    <div className="p-4 border-b-3 border-ink flex items-center h-17">
      <a
        href="#"
        className={`font-display text-3xl font-extrabold ${isOpen ? 'block' : 'hidden'}`}
      >
        [ML]
      </a>

      <Button
        variant="icon_ghost"
        onClick={() => onClick(!isOpen)}
        className="ml-auto"
      >
        <img
          src={isOpen ? lpClose : lpOpen}
          alt={
            isOpen === true
              ? t.nav.altTexts.collapseSidebar
              : t.nav.altTexts.expandSidebar
          }
          className="w-8"
        />
      </Button>
    </div>
  );
}
