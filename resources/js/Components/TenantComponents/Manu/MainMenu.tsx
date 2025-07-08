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
        icon={<CircleGauge size={20} />}
      />

      {showInventory && (
        <>
          <MainMenuItem
            text="Inventory"
            link=""
            icon={<Building size={20} />}
            onClick={toggleProjectDropdown}
            rightIcon={
              <ChevronDown
                size={18}
                className={`text-gray-400 transition-transform duration-200 ${isProjectOpen ? 'rotate-180' : ''}`}
              />
            }
          />
          {isProjectOpen && (
            <div className="ml-4 mt-1">
              <MainMenuItem
                text="Projects"
                link="project.list"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Blocks"
                link="block.list"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Inventory"
                link="view.project"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Plots"
                link="plot.list"
                icon={<Minus size={15} />}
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
            icon={<Calendar size={20} />}
            onClick={toggleBookingDropdown}
            rightIcon={
              <ChevronDown
                size={18}
                className={`text-gray-400 transition-transform duration-200 ${isBookingOpen ? 'rotate-180' : ''}`}
              />
            }
          />
          {isBookingOpen && (
            <div className="ml-4 mt-1">
              <MainMenuItem
                text="Plot Bookings"
                link="bookings"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Payment Plans"
                link="payment-plans"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Customers"
                link="customers"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Cancel Bookings"
                link="cancel-bookings"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Transfer Bookings"
                link="transfer-bookings"
                icon={<Minus size={15} />}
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
            icon={<CreditCard size={22} />}
            onClick={toggleFinanceDropdown}
            rightIcon={
              <ChevronDown
                size={18}
                className={`text-gray-400 transition-transform duration-200 ${isFinanceOpen ? 'rotate-180' : ''}`}
              />
            }
          />
          {isFinanceOpen && (
            <div className="ml-4 mt-1">
              <MainMenuItem
                text="Accounts"
                link="accounts"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Banks"
                link="banks"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Vouchers"
                link="vouchers"
                icon={<Minus size={15} />}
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
            icon={<Users size={20} />}
            onClick={toggleEmployeeDropdown}
            rightIcon={
              <ChevronDown
                size={18}
                className={`text-gray-400 transition-transform duration-200 ${isEmployeeOpen ? 'rotate-180' : ''}`}
              />
            }
          />
          {isEmployeeOpen && (
            <div className="ml-4 mt-1">
              <MainMenuItem
                text="Departments"
                link="departments"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Designations"
                link="designations"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Employees"
                link="users"
                icon={<Minus size={15} />}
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
            icon={<FileText size={20} />}
            onClick={toggleReportsDropdown}
            rightIcon={
              <ChevronDown
                size={18}
                className={`text-gray-400 transition-transform duration-200 ${isReportsOpen ? 'rotate-180' : ''}`}
              />
            }
          />
          {isReportsOpen && (
            <div className="ml-4 mt-1">
              <MainMenuItem
                text="Trial Balance"
                link="trial-balance-report"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Profit & Loss"
                link="profit-loss-report"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
              <MainMenuItem
                text="Accounts"
                link="accounts-report"
                icon={<Minus size={15} />}
                extraClasses="opacity-70"
              />
            </div>
          )}
        </>
      )}
    </div>
  );


}
