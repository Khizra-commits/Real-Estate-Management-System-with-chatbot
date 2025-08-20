import React, { useEffect, useState } from 'react';
import MainMenuItem from '@/Components/TenantComponents/Manu/MainMenuItem';
import {
  Building,
  CircleGauge,
  ChevronDown,
  Users,
  Calendar,
  CreditCard,
  Minus,
  FileText,
  LucideGhost,
} from 'lucide-react';

interface MainMenuProps {
  className?: string;
  modules?: any; // Add proper type if available
}

export default function MainMenu({ className, modules }: MainMenuProps) {
  const showHR = modules?.HR;
  const showInventory = modules?.Inventory;
  const showBooking = modules?.Booking;
  const showFinance = modules?.Finance;
  const showReports = modules?.Reports;

  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    if (
      route().current('bookings*') ||
      route().current('payment-plans*') ||
      route().current('cancel-bookings*') ||
      route().current('customers*') ||
      route().current('transfer-bookings*')
    ) {
      setOpenMenu('booking');
    }
    if (
      route().current('accounts*') ||
      route().current('banks*') ||
      route().current('vouchers*')
    ) {
      setOpenMenu('finance');
    }
    if (
      route().current('departments*') ||
      route().current('designations*') ||
      route().current('users*')
    ) {
      setOpenMenu('hr');
    }
    if (
      route().current('trial-balance-report*') ||
      route().current('profit-loss-report*') ||
      route().current('accounts-report*') ||
      route().current('booking-report*') ||
      route().current('collection-report*') ||
      route().current('inventory-report*')
    ) {
      setOpenMenu('reports');
    }
    if (
      route().current('project.list') ||
      route().current('block.list') ||
      route().current('view.project') ||
      route().current('plot.list')
    ) {
      setOpenMenu('inventory');
    }
  }, []);

  const toggleDropdown = (menu: string) => {
    setOpenMenu(prev => (prev === menu ? null : menu));
  };

  return (
    <div className={className}>
      <MainMenuItem
        text="Dashboard"
        link="tenant.dashboard"
        icon={<CircleGauge size={16} />}
      />

      {showInventory && (
        <>
          <MainMenuItem
            text="Inventory"
            link=""
            icon={<Building size={16} />}
            onClick={() => toggleDropdown('inventory')}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${
                  openMenu === 'inventory' ? 'rotate-180' : ''
                }`}
              />
            }
          />
          {openMenu === 'inventory' && (
            <div>
              <MainMenuItem text="Projects" link="project.list" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Blocks" link="block.list" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Articles" link="plot.list" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Inventory" link="view.project" icon={<Minus size={10} />} extraClasses="opacity-70" />
            </div>
          )}
        </>
      )}

      {showBooking && (
        <>
          <MainMenuItem
            text="Bookings"
            link=""
            icon={<Calendar size={16} />}
            onClick={() => toggleDropdown('booking')}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${
                  openMenu === 'booking' ? 'rotate-180' : ''
                }`}
              />
            }
          />
          {openMenu === 'booking' && (
            <div>
              <MainMenuItem text="Bookings" link="bookings" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Plans" link="payment-plans" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Customers" link="customers" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Cancelled" link="cancel-bookings" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Transferred" link="transfer-bookings" icon={<Minus size={10} />} extraClasses="opacity-70" />
            </div>
          )}
        </>
      )}

      {showFinance && (
        <>
          <MainMenuItem
            text="Finance"
            link=""
            icon={<CreditCard size={17} />}
            onClick={() => toggleDropdown('finance')}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${
                  openMenu === 'finance' ? 'rotate-180' : ''
                }`}
              />
            }
          />
          {openMenu === 'finance' && (
            <div>
              <MainMenuItem text="Accounts" link="accounts" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Banks" link="banks" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Vouchers" link="vouchers" icon={<Minus size={10} />} extraClasses="opacity-70" />
            </div>
          )}
        </>
      )}

      {showHR && (
        <>
          <MainMenuItem
            text="HR"
            link=""
            icon={<Users size={16} />}
            onClick={() => toggleDropdown('hr')}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${
                  openMenu === 'hr' ? 'rotate-180' : ''
                }`}
              />
            }
          />
          {openMenu === 'hr' && (
            <div>
              <MainMenuItem text="Departments" link="departments" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Designations" link="designations" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Employees" link="users" icon={<Minus size={10} />} extraClasses="opacity-70" />
            </div>
          )}
        </>
      )}

      {showReports && (
        <>
          <MainMenuItem
            text="Reports"
            link=""
            icon={<FileText size={16} />}
            onClick={() => toggleDropdown('reports')}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${
                  openMenu === 'reports' ? 'rotate-180' : ''
                }`}
              />
            }
          />
          {openMenu === 'reports' && (
            <div>
              <MainMenuItem text="Accounts" link="accounts-report" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Bookings" link="booking-report" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Collection" link="collection-report" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Inventory" link="inventory-report" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Trial Balance" link="trial-balance-report" icon={<Minus size={10} />} extraClasses="opacity-70" />
              <MainMenuItem text="Profit & Loss" link="profit-loss-report" icon={<Minus size={10} />} extraClasses="opacity-70" />
            </div>
          )}
        </>
      )}
      <MainMenuItem text="Logs" link="logs" icon={<LucideGhost size={16} />} />
    </div>
  );
}
