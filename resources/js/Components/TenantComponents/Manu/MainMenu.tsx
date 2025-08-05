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
  FileText
} from 'lucide-react';

interface MainMenuProps {
  className?: string;
}

export default function MainMenu({ className, modules }: MainMenuProps) {

  const showHR = modules?.HR;
  const showInventory = modules?.Inventory;
  const showBooking = modules?.Booking;
  const showFinance = modules?.Finance;
  const showReports = modules?.Reports;

  const [isEmployeeOpen, setIsEmployeeOpen] = useState(false);
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isFinanceOpen, setIsFinanceOpen] = useState(false);
  const [isReportsOpen, setIsReportsOpen] = useState(false);

   useEffect(() => {
    if (
      route().current('bookings*') ||
      route().current('payment-plans*') ||
      route().current('cancel-bookings*') ||
      route().current('customers*')
    ) {
      setIsBookingOpen(true);
    }
    if (
      route().current('accounts*') ||
      route().current('banks*') ||
      route().current('vouchers*')
    ) {
      setIsFinanceOpen(true);
    }
    if (
      route().current('departments*') ||
      route().current('designations*') ||
      route().current('users*')
    ) {
      setIsEmployeeOpen(true);
    }
    if (
      route().current('trial-balance-report*') ||
      route().current('profit-loss-report*') ||
      route().current('accounts-report*')
    ) {
      setIsReportsOpen(true);
    }
  }, []);

  const toggleEmployeeDropdown = () => {
    setIsEmployeeOpen(prev => !prev);
  };

  const toggleProjectDropdown = () => {
    setIsProjectOpen(prev => !prev);
  };

  const toggleBookingDropdown = () => {
    setIsBookingOpen(prev => !prev);
  };

  const toggleFinanceDropdown = () => {
    setIsFinanceOpen(prev => !prev);
  };

  const toggleReportsDropdown = () => {
    setIsReportsOpen(prev => !prev);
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
            onClick={toggleProjectDropdown}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${isProjectOpen ? 'rotate-140' : ''}`}
              />
            }
          />
          {isProjectOpen && (
            <div className="">
              <MainMenuItem
                text="Projects"
                link="project.list"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Blocks"
                link="block.list"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Inventory"
                link="view.project"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Plots"
                link="plot.list"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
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
            onClick={toggleBookingDropdown}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${isBookingOpen ? 'rotate-140' : ''}`}
              />
            }
          />
          {isBookingOpen && (
            <div className="">
              <MainMenuItem
                text="Plot Bookings"
                link="bookings"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Plans"
                link="payment-plans"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Customers"
                link="customers"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Cancelled"
                link="cancel-bookings"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Transferred"
                link="transfer-bookings"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
            </div>
          )}
        </>
      )}

      {showFinance && (
        <>
          <MainMenuItem
            text="Finance"
            link="finance"
            icon={<CreditCard size={17} />}
            onClick={toggleFinanceDropdown}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${isFinanceOpen ? 'rotate-140' : ''}`}
              />
            }
          />
          {isFinanceOpen && (
            <div className="">
              <MainMenuItem
                text="Accounts"
                link="accounts"
                icon={<Minus size={10} />}
                extraClasses="opacity-70 text-xsm"
              />
              <MainMenuItem
                text="Banks"
                link="banks"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Vouchers"
                link="vouchers"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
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
            onClick={toggleEmployeeDropdown}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${isEmployeeOpen ? 'rotate-140' : ''}`}
              />
            }
          />
          {isEmployeeOpen && (
            <div className="">
              <MainMenuItem
                text="Departments"
                link="departments"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Designations"
                link="designations"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Employees"
                link="users"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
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
            onClick={toggleReportsDropdown}
            rightIcon={
              <ChevronDown
                size={14}
                className={`text-gray-400 transition-transform duration-160 ${isReportsOpen ? 'rotate-140' : ''}`}
              />
            }
          />
          {isReportsOpen && (
            <div className="">
              <MainMenuItem
                text="Accounts"
                link="accounts-report"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Bookings"
                link="booking-report"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Collection"
                link="collection-report"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Inventory"
                link="inventory-report"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Trial Balance"
                link="trial-balance-report"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Profit & Loss"
                link="profit-loss-report"
                icon={<Minus size={10} />}
                extraClasses="opacity-70"
              />
            </div>
          )}
        </>
      )}
    </div>
  );


}
